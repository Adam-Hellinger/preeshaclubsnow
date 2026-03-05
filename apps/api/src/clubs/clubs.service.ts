import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Club, ClubCategory, ClubVisibility, ClubApprovalStatus } from './club.entity';
import { ClubMember, ClubMemberRole } from './club-member.entity';
import { ClubMedia, ClubMediaType } from './club-media.entity';
import { MembershipStatus } from '../institutions/institution-member.entity';
import { CreateClubInput } from './dto/create-club.input';
import { UpdateClubInput } from './dto/update-club.input';
import { UserRole } from '../users/user.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ClubsService {
  constructor(
    @InjectRepository(Club)
    private readonly clubRepository: Repository<Club>,
    @InjectRepository(ClubMember)
    private readonly clubMemberRepository: Repository<ClubMember>,
    @InjectRepository(ClubMedia)
    private readonly clubMediaRepository: Repository<ClubMedia>,
  ) {}

  async findAll(category?: ClubCategory, institutionId?: string): Promise<Club[]> {
    const query = this.clubRepository
      .createQueryBuilder('club')
      .leftJoinAndSelect('club.members', 'members', 'members.status = :approved', { approved: MembershipStatus.APPROVED })
      .leftJoinAndSelect('members.user', 'user')
      .leftJoinAndSelect('club.institution', 'institution')
      .where('club.isActive = :isActive', { isActive: true })
      .andWhere('club.approvalStatus = :approved', { approved: ClubApprovalStatus.APPROVED })
      .andWhere('club.visibility != :private', { private: ClubVisibility.PRIVATE });

    if (category) {
      query.andWhere('club.category = :category', { category });
    }

    if (institutionId) {
      query.andWhere('club.institutionId = :institutionId', { institutionId });
    }

    return query.orderBy('club.name', 'ASC').getMany();
  }

  async findOne(id: string): Promise<Club> {
    const club = await this.clubRepository.findOne({
      where: { id },
      relations: ['members', 'members.user', 'announcements', 'announcements.author', 'events', 'institution', 'media'],
    });
    if (!club) {
      throw new NotFoundException(`Club with ID ${id} not found`);
    }
    return club;
  }

  /**
   * Returns a filtered view of the club depending on the requester's membership.
   * For RESTRICTED clubs, non-members see only basic info.
   */
  async findOneForUser(id: string, userId?: string): Promise<Club> {
    const club = await this.findOne(id);

    if (club.visibility === ClubVisibility.PRIVATE) {
      if (!userId) throw new NotFoundException(`Club with ID ${id} not found`);
      const isMem = await this.isMember(id, userId);
      if (!isMem) throw new NotFoundException(`Club with ID ${id} not found`);
    }

    if (club.visibility === ClubVisibility.RESTRICTED && userId) {
      const isMem = await this.isMember(id, userId);
      if (!isMem) {
        club.announcements = [];
        club.members = [];
        club.events = (club.events || []).filter((e: any) => e.isPublic !== false);
      }
    } else if (club.visibility === ClubVisibility.RESTRICTED && !userId) {
      club.announcements = [];
      club.members = [];
      club.events = (club.events || []).filter((e: any) => e.isPublic !== false);
    }

    return club;
  }

  async findByName(name: string): Promise<Club | null> {
    return this.clubRepository.findOne({ where: { name } });
  }

  async findByInviteCode(inviteCode: string): Promise<Club | null> {
    return this.clubRepository.findOne({
      where: { inviteCode },
      relations: ['members', 'members.user', 'institution'],
    });
  }

  async search(query: string, institutionId?: string): Promise<Club[]> {
    const qb = this.clubRepository
      .createQueryBuilder('club')
      .leftJoinAndSelect('club.members', 'members', 'members.status = :approved', { approved: MembershipStatus.APPROVED })
      .leftJoinAndSelect('club.institution', 'institution')
      .where('club.isActive = :isActive', { isActive: true })
      .andWhere('club.approvalStatus = :clubApproved', { clubApproved: ClubApprovalStatus.APPROVED })
      .andWhere('club.visibility != :private', { private: ClubVisibility.PRIVATE })
      .andWhere('(club.name LIKE :query OR club.description LIKE :query)', {
        query: `%${query}%`,
      });

    if (institutionId) {
      qb.andWhere('club.institutionId = :institutionId', { institutionId });
    }

    return qb.orderBy('club.name', 'ASC').getMany();
  }

  async create(createClubInput: CreateClubInput, creatorId: string, userRole?: UserRole): Promise<Club> {
    const existingClub = await this.findByName(createClubInput.name);
    if (existingClub) {
      throw new ConflictException('Club with this name already exists');
    }

    const clubData: Partial<Club> = { ...createClubInput };

    if (clubData.visibility === ClubVisibility.PRIVATE) {
      clubData.inviteCode = uuidv4().replace(/-/g, '').substring(0, 12);
    }

    const isSuperAdmin = userRole === UserRole.SUPER_ADMIN;
    let autoApproveClub = isSuperAdmin || !clubData.institutionId;

    if (clubData.institutionId && !autoApproveClub) {
      const isInstAdmin = await this.isInstitutionAdmin(clubData.institutionId, creatorId);
      autoApproveClub = isInstAdmin;
    }

    clubData.approvalStatus = autoApproveClub
      ? ClubApprovalStatus.APPROVED
      : ClubApprovalStatus.PENDING;

    const club = this.clubRepository.create(clubData);
    const savedClub = await this.clubRepository.save(club);

    await this.addMember(savedClub.id, creatorId, ClubMemberRole.PRESIDENT, true);

    return this.findOne(savedClub.id);
  }

  async update(id: string, updateClubInput: UpdateClubInput, userId: string): Promise<Club> {
    const club = await this.findOne(id);

    await this.checkLeaderPermission(id, userId);

    const oldVisibility = club.visibility;
    Object.assign(club, updateClubInput);

    if (club.visibility === ClubVisibility.PRIVATE && !club.inviteCode) {
      club.inviteCode = uuidv4().replace(/-/g, '').substring(0, 12);
    }

    if (oldVisibility === ClubVisibility.PRIVATE && club.visibility !== ClubVisibility.PRIVATE) {
      club.inviteCode = undefined as any;
    }

    return this.clubRepository.save(club);
  }

  async regenerateInviteCode(clubId: string, userId: string): Promise<Club> {
    const club = await this.findOne(clubId);
    await this.checkLeaderPermission(clubId, userId);

    if (club.visibility !== ClubVisibility.PRIVATE) {
      throw new ForbiddenException('Invite codes are only for private clubs');
    }

    club.inviteCode = uuidv4().replace(/-/g, '').substring(0, 12);
    return this.clubRepository.save(club);
  }

  async joinByInviteCode(
    inviteCode: string,
    userId: string,
    emailVerified: boolean,
    userRole?: UserRole,
  ): Promise<ClubMember> {
    const isSuperAdmin = userRole === UserRole.SUPER_ADMIN;
    const club = await this.findByInviteCode(inviteCode);
    if (!club) {
      throw new NotFoundException('Invalid invite code');
    }

    if (!isSuperAdmin && !emailVerified) {
      throw new ForbiddenException('You must verify your email before joining clubs');
    }

    if (club.institution?.restrictClubsToMembers && !isSuperAdmin) {
      const isInstMember = await this.isInstitutionMember(club.institutionId!, userId);
      if (!isInstMember) {
        throw new ForbiddenException(
          'This club is restricted to members of ' + club.institution.name,
        );
      }
    }

    const existing = await this.clubMemberRepository.findOne({
      where: { clubId: club.id, userId },
    });
    if (existing) {
      if (existing.status === MembershipStatus.APPROVED) {
        throw new ConflictException('You are already a member of this club');
      }
      existing.status = MembershipStatus.APPROVED;
      existing.approvedAt = new Date();
      const saved = await this.clubMemberRepository.save(existing);
      saved.club = club;
      return saved;
    }

    const member = this.clubMemberRepository.create({
      clubId: club.id,
      userId,
      role: ClubMemberRole.MEMBER,
      status: MembershipStatus.APPROVED,
      approvedAt: new Date(),
    });
    const saved = await this.clubMemberRepository.save(member);
    saved.club = club;
    return saved;
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const memberRole = await this.getMemberRole(id, userId);
    if (memberRole !== ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('Only the club president can delete the club');
    }

    const club = await this.findOne(id);
    await this.clubRepository.remove(club);
    return true;
  }

  // Membership Management
  async requestToJoin(
    clubId: string,
    userId: string,
    userRole?: UserRole,
    emailVerified?: boolean,
  ): Promise<ClubMember> {
    const isSuperAdmin = userRole === UserRole.SUPER_ADMIN;
    const club = await this.findOne(clubId);

    if (!isSuperAdmin && !emailVerified) {
      throw new ForbiddenException('You must verify your email before joining clubs');
    }

    if (club.visibility === ClubVisibility.PRIVATE && !isSuperAdmin) {
      throw new ForbiddenException('This club is private. You need an invite code to join.');
    }

    if (club.institution?.restrictClubsToMembers && !isSuperAdmin) {
      const isInstMember = await this.isInstitutionMember(club.institutionId!, userId);
      if (!isInstMember) {
        throw new ForbiddenException(
          'This club is restricted to members of ' + club.institution.name,
        );
      }
    }

    const autoApprove =
      isSuperAdmin || club.visibility === ClubVisibility.PUBLIC_OPEN;

    const existingMember = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });

    if (existingMember) {
      if (existingMember.status === MembershipStatus.APPROVED) {
        throw new ConflictException('You are already a member of this club');
      }
      if (existingMember.status === MembershipStatus.PENDING && !autoApprove) {
        throw new ConflictException('You already have a pending request to join this club');
      }
      existingMember.status = autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING;
      existingMember.approvedAt = autoApprove ? new Date() : undefined;
      existingMember.requestedAt = new Date();
      return this.clubMemberRepository.save(existingMember);
    }

    const member = this.clubMemberRepository.create({
      clubId,
      userId,
      role: ClubMemberRole.MEMBER,
      status: autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING,
      approvedAt: autoApprove ? new Date() : undefined,
    });
    return this.clubMemberRepository.save(member);
  }

  async addMember(
    clubId: string,
    userId: string,
    role: ClubMemberRole = ClubMemberRole.MEMBER,
    autoApprove: boolean = false,
  ): Promise<ClubMember> {
    const existingMember = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });
    if (existingMember) {
      throw new ConflictException('User is already a member of this club');
    }

    const member = this.clubMemberRepository.create({
      clubId,
      userId,
      role,
      status: autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING,
      approvedAt: autoApprove ? new Date() : undefined,
    });
    return this.clubMemberRepository.save(member);
  }

  async approveMember(clubId: string, targetUserId: string, adminUserId: string): Promise<ClubMember> {
    await this.checkLeaderPermission(clubId, adminUserId);

    const membership = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
      relations: ['user'],
    });

    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    if (membership.status === MembershipStatus.APPROVED) {
      throw new ConflictException('User is already approved');
    }

    membership.status = MembershipStatus.APPROVED;
    membership.approvedAt = new Date();
    return this.clubMemberRepository.save(membership);
  }

  async rejectMember(clubId: string, targetUserId: string, adminUserId: string): Promise<ClubMember> {
    await this.checkLeaderPermission(clubId, adminUserId);

    const membership = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
      relations: ['user'],
    });

    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    membership.status = MembershipStatus.REJECTED;
    return this.clubMemberRepository.save(membership);
  }

  async removeMember(clubId: string, targetUserId: string, adminUserId: string): Promise<boolean> {
    await this.checkLeaderPermission(clubId, adminUserId);

    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
    });
    if (!member) {
      throw new NotFoundException('User is not a member of this club');
    }

    if (member.role === ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('Cannot remove the club president');
    }

    await this.clubMemberRepository.remove(member);
    return true;
  }

  async leaveClub(clubId: string, userId: string): Promise<boolean> {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId },
    });
    if (!member) {
      throw new NotFoundException('You are not a member of this club');
    }

    if (member.role === ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('President cannot leave. Transfer presidency first.');
    }

    await this.clubMemberRepository.remove(member);
    return true;
  }

  async updateMemberRole(
    clubId: string,
    targetUserId: string,
    role: ClubMemberRole,
    adminUserId: string,
  ): Promise<ClubMember> {
    const adminRole = await this.getMemberRole(clubId, adminUserId);
    if (adminRole !== ClubMemberRole.PRESIDENT) {
      throw new ForbiddenException('Only the president can change member roles');
    }

    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId: targetUserId },
      relations: ['user'],
    });
    if (!member) {
      throw new NotFoundException('User is not a member of this club');
    }

    if (role === ClubMemberRole.PRESIDENT && member.role !== ClubMemberRole.PRESIDENT) {
      const currentPresident = await this.clubMemberRepository.findOne({
        where: { clubId, role: ClubMemberRole.PRESIDENT },
      });
      if (currentPresident) {
        currentPresident.role = ClubMemberRole.OFFICER;
        await this.clubMemberRepository.save(currentPresident);
      }
    }

    member.role = role;
    return this.clubMemberRepository.save(member);
  }

  async getPendingRequests(clubId: string, adminUserId: string): Promise<ClubMember[]> {
    await this.checkLeaderPermission(clubId, adminUserId);

    return this.clubMemberRepository.find({
      where: { clubId, status: MembershipStatus.PENDING },
      relations: ['user'],
      order: { requestedAt: 'ASC' },
    });
  }

  // Media Management
  async addMedia(
    clubId: string,
    url: string,
    type: ClubMediaType,
    userId: string,
    caption?: string,
  ): Promise<ClubMedia> {
    await this.checkLeaderPermission(clubId, userId);

    if (type === ClubMediaType.LOGO || type === ClubMediaType.COVER) {
      await this.clubMediaRepository.update(
        { clubId, type, isPrimary: true },
        { isPrimary: false },
      );
    }

    const media = this.clubMediaRepository.create({
      clubId,
      url,
      type,
      caption,
      uploadedById: userId,
      isPrimary: type !== ClubMediaType.GALLERY,
    });
    return this.clubMediaRepository.save(media);
  }

  async removeMedia(mediaId: string, userId: string): Promise<boolean> {
    const media = await this.clubMediaRepository.findOne({
      where: { id: mediaId },
      relations: ['club'],
    });
    if (!media) {
      throw new NotFoundException('Media not found');
    }

    await this.checkLeaderPermission(media.clubId, userId);
    await this.clubMediaRepository.remove(media);
    return true;
  }

  // Helper methods
  async isMember(clubId: string, userId: string): Promise<boolean> {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId, status: MembershipStatus.APPROVED },
    });
    return !!member;
  }

  async getMemberRole(clubId: string, userId: string): Promise<ClubMemberRole | null> {
    const member = await this.clubMemberRepository.findOne({
      where: { clubId, userId, status: MembershipStatus.APPROVED },
    });
    return member?.role || null;
  }

  async isLeader(clubId: string, userId: string): Promise<boolean> {
    const role = await this.getMemberRole(clubId, userId);
    return role === ClubMemberRole.PRESIDENT || role === ClubMemberRole.OFFICER;
  }

  private async checkLeaderPermission(clubId: string, userId: string): Promise<void> {
    const isLeader = await this.isLeader(clubId, userId);
    if (!isLeader) {
      throw new ForbiddenException('You do not have permission to perform this action');
    }
  }

  async getPendingClubsForInstitution(institutionId: string): Promise<Club[]> {
    return this.clubRepository.find({
      where: { institutionId, approvalStatus: ClubApprovalStatus.PENDING },
      relations: ['members', 'members.user'],
      order: { createdAt: 'ASC' },
    });
  }

  async approveClub(clubId: string): Promise<Club> {
    const club = await this.findOne(clubId);
    club.approvalStatus = ClubApprovalStatus.APPROVED;
    return this.clubRepository.save(club);
  }

  async rejectClub(clubId: string): Promise<Club> {
    const club = await this.findOne(clubId);
    club.approvalStatus = ClubApprovalStatus.REJECTED;
    return this.clubRepository.save(club);
  }

  private async isInstitutionAdmin(institutionId: string, userId: string): Promise<boolean> {
    const result = await this.clubMemberRepository.manager.query(
      `SELECT 1 FROM institution_members WHERE institutionId = ? AND userId = ? AND status = 'APPROVED' AND role IN ('ADMIN', 'OWNER') LIMIT 1`,
      [institutionId, userId],
    );
    return result.length > 0;
  }

  private async isInstitutionMember(institutionId: string, userId: string): Promise<boolean> {
    const result = await this.clubMemberRepository.manager.query(
      `SELECT 1 FROM institution_members WHERE "institutionId" = $1 AND "userId" = $2 AND status = 'APPROVED' LIMIT 1`,
      [institutionId, userId],
    );
    return result.length > 0;
  }
}
