import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Institution, InstitutionStatus } from './institution.entity';
import { InstitutionMember, InstitutionMemberRole, MembershipStatus } from './institution-member.entity';
import { CreateInstitutionInput } from './dto/create-institution.input';
import { UpdateInstitutionInput } from './dto/update-institution.input';
import { User, UserRole } from '../users/user.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class InstitutionsService {
  constructor(
    @InjectRepository(Institution)
    private institutionRepository: Repository<Institution>,
    @InjectRepository(InstitutionMember)
    private memberRepository: Repository<InstitutionMember>,
    private readonly usersService: UsersService,
  ) {}

  async findAll(): Promise<Institution[]> {
    return this.institutionRepository.find({
      where: { isActive: true, status: InstitutionStatus.APPROVED },
      relations: ['members', 'members.user', 'clubs'],
      order: { name: 'ASC' },
    });
  }

  async findAllPending(): Promise<Institution[]> {
    return this.institutionRepository.find({
      where: { status: InstitutionStatus.PENDING },
      relations: ['members', 'members.user', 'clubs', 'createdBy'],
      order: { createdAt: 'ASC' },
    });
  }

  async findMyInstitutionRequests(userId: string): Promise<Institution[]> {
    return this.institutionRepository.find({
      where: { createdById: userId },
      relations: ['members', 'members.user', 'clubs'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Institution> {
    const institution = await this.institutionRepository.findOne({
      where: { id },
      relations: ['members', 'members.user', 'clubs', 'clubs.members'],
    });
    if (!institution) {
      throw new NotFoundException(`Institution with ID ${id} not found`);
    }
    return institution;
  }

  async findBySlug(slug: string): Promise<Institution> {
    const institution = await this.institutionRepository.findOne({
      where: { slug },
      relations: ['members', 'members.user', 'clubs'],
    });
    if (!institution) {
      throw new NotFoundException(`Institution with slug ${slug} not found`);
    }
    return institution;
  }

  async findUserInstitutions(userId: string): Promise<Institution[]> {
    const memberships = await this.memberRepository.find({
      where: { userId, status: MembershipStatus.APPROVED },
      relations: ['institution', 'institution.clubs'],
    });
    return memberships.map((m) => m.institution);
  }

  async create(input: CreateInstitutionInput, creatorId: string): Promise<Institution> {
    const creator = await this.usersService.findOne(creatorId);
    if (!creator.emailVerified) {
      throw new ForbiddenException('You must verify your email before creating an institution');
    }

    const existingSlug = await this.institutionRepository.findOne({ where: { slug: input.slug } });
    if (existingSlug) {
      throw new ConflictException('An institution with this slug already exists');
    }

    const existingName = await this.institutionRepository.findOne({ where: { name: input.name } });
    if (existingName) {
      throw new ConflictException('An institution with this name already exists');
    }

    const institution = this.institutionRepository.create({
      ...input,
      status: InstitutionStatus.PENDING,
      createdById: creatorId,
    });
    const savedInstitution = await this.institutionRepository.save(institution);

    await this.addMember(savedInstitution.id, creatorId, InstitutionMemberRole.OWNER, true);

    return this.findOne(savedInstitution.id);
  }

  async approveInstitution(id: string, adminId: string): Promise<Institution> {
    const institution = await this.findOne(id);
    institution.status = InstitutionStatus.APPROVED;
    institution.reviewedAt = new Date();
    institution.reviewedById = adminId;
    institution.rejectionReason = undefined;
    return this.institutionRepository.save(institution);
  }

  async rejectInstitution(id: string, adminId: string, reason: string): Promise<Institution> {
    const institution = await this.findOne(id);
    institution.status = InstitutionStatus.REJECTED;
    institution.reviewedAt = new Date();
    institution.reviewedById = adminId;
    institution.rejectionReason = reason;
    return this.institutionRepository.save(institution);
  }

  async update(input: UpdateInstitutionInput, userId: string): Promise<Institution> {
    const institution = await this.findOne(input.id);
    
    // Check if user has permission to update
    await this.checkAdminPermission(input.id, userId);

    // Check for slug conflict if changing
    if (input.slug && input.slug !== institution.slug) {
      const existingSlug = await this.institutionRepository.findOne({ where: { slug: input.slug } });
      if (existingSlug) {
        throw new ConflictException('An institution with this slug already exists');
      }
    }

    Object.assign(institution, input);
    return this.institutionRepository.save(institution);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    // Only owner can delete
    const membership = await this.getMembership(id, userId);
    if (!membership || membership.role !== InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Only the owner can delete this institution');
    }

    const result = await this.institutionRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  // Membership management
  async requestToJoin(institutionId: string, userId: string, userRole?: UserRole): Promise<InstitutionMember> {
    const autoApprove = userRole === UserRole.SUPER_ADMIN;

    const existing = await this.memberRepository.findOne({
      where: { institutionId, userId },
    });
    
    if (existing) {
      if (existing.status === MembershipStatus.APPROVED) {
        throw new ConflictException('You are already a member of this institution');
      }
      if (existing.status === MembershipStatus.PENDING && !autoApprove) {
        throw new ConflictException('You already have a pending request to join this institution');
      }
      existing.status = autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING;
      existing.approvedAt = autoApprove ? new Date() : undefined;
      existing.requestedAt = new Date();
      return this.memberRepository.save(existing);
    }

    const member = this.memberRepository.create({
      institutionId,
      userId,
      role: InstitutionMemberRole.MEMBER,
      status: autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING,
      approvedAt: autoApprove ? new Date() : undefined,
    });
    return this.memberRepository.save(member);
  }

  async addMember(
    institutionId: string,
    userId: string,
    role: InstitutionMemberRole = InstitutionMemberRole.MEMBER,
    autoApprove: boolean = false,
  ): Promise<InstitutionMember> {
    const existing = await this.memberRepository.findOne({
      where: { institutionId, userId },
    });
    
    if (existing) {
      throw new ConflictException('User is already a member of this institution');
    }

    const member = this.memberRepository.create({
      institutionId,
      userId,
      role,
      status: autoApprove ? MembershipStatus.APPROVED : MembershipStatus.PENDING,
      approvedAt: autoApprove ? new Date() : undefined,
    });
    return this.memberRepository.save(member);
  }

  async approveMember(institutionId: string, targetUserId: string, adminUserId: string): Promise<InstitutionMember> {
    await this.checkAdminPermission(institutionId, adminUserId);

    const membership = await this.memberRepository.findOne({
      where: { institutionId, userId: targetUserId },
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
    return this.memberRepository.save(membership);
  }

  async rejectMember(institutionId: string, targetUserId: string, adminUserId: string): Promise<InstitutionMember> {
    await this.checkAdminPermission(institutionId, adminUserId);

    const membership = await this.memberRepository.findOne({
      where: { institutionId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Membership request not found');
    }

    membership.status = MembershipStatus.REJECTED;
    return this.memberRepository.save(membership);
  }

  async updateMemberRole(
    institutionId: string,
    targetUserId: string,
    newRole: InstitutionMemberRole,
    adminUserId: string,
  ): Promise<InstitutionMember> {
    // Only owner can change roles
    const adminMembership = await this.getMembership(institutionId, adminUserId);
    if (!adminMembership || adminMembership.role !== InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Only the owner can change member roles');
    }

    const membership = await this.memberRepository.findOne({
      where: { institutionId, userId: targetUserId },
      relations: ['user'],
    });
    
    if (!membership) {
      throw new NotFoundException('Member not found');
    }

    // Cannot demote the owner
    if (membership.role === InstitutionMemberRole.OWNER && newRole !== InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Cannot demote the owner');
    }

    membership.role = newRole;
    return this.memberRepository.save(membership);
  }

  async removeMember(institutionId: string, targetUserId: string, adminUserId: string): Promise<boolean> {
    await this.checkAdminPermission(institutionId, adminUserId);

    const membership = await this.getMembership(institutionId, targetUserId);
    if (!membership) {
      throw new NotFoundException('Member not found');
    }

    // Cannot remove the owner
    if (membership.role === InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Cannot remove the owner');
    }

    const result = await this.memberRepository.delete({ institutionId, userId: targetUserId });
    return (result.affected ?? 0) > 0;
  }

  async leaveInstitution(institutionId: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(institutionId, userId);
    if (!membership) {
      throw new NotFoundException('You are not a member of this institution');
    }

    // Owner cannot leave - must transfer ownership first
    if (membership.role === InstitutionMemberRole.OWNER) {
      throw new ForbiddenException('Owner cannot leave. Transfer ownership first.');
    }

    const result = await this.memberRepository.delete({ institutionId, userId });
    return (result.affected ?? 0) > 0;
  }

  async getPendingRequests(institutionId: string, adminUserId: string): Promise<InstitutionMember[]> {
    await this.checkAdminPermission(institutionId, adminUserId);

    return this.memberRepository.find({
      where: { institutionId, status: MembershipStatus.PENDING },
      relations: ['user'],
      order: { requestedAt: 'ASC' },
    });
  }

  // Helper methods
  async getMembership(institutionId: string, userId: string): Promise<InstitutionMember | null> {
    return this.memberRepository.findOne({
      where: { institutionId, userId },
      relations: ['user', 'institution'],
    });
  }

  async isMember(institutionId: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(institutionId, userId);
    return membership?.status === MembershipStatus.APPROVED;
  }

  async isAdmin(institutionId: string, userId: string): Promise<boolean> {
    const membership = await this.getMembership(institutionId, userId);
    if (!membership || membership.status !== MembershipStatus.APPROVED) {
      return false;
    }
    return [InstitutionMemberRole.ADMIN, InstitutionMemberRole.OWNER].includes(membership.role);
  }

  private async checkAdminPermission(institutionId: string, userId: string): Promise<void> {
    const isAdmin = await this.isAdmin(institutionId, userId);
    if (!isAdmin) {
      throw new ForbiddenException('You do not have permission to perform this action');
    }
  }
}
