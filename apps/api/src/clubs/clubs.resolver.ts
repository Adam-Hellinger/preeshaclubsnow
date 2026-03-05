import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Club, ClubCategory } from './club.entity';
import { ClubMember, ClubMemberRole } from './club-member.entity';
import { ClubMedia, ClubMediaType } from './club-media.entity';
import { ClubsService } from './clubs.service';
import { CreateClubInput } from './dto/create-club.input';
import { UpdateClubInput } from './dto/update-club.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OptionalAuthGuard } from '../auth/guards/optional-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver(() => Club)
export class ClubsResolver {
  constructor(private readonly clubsService: ClubsService) {}

  @Query(() => [Club], { name: 'clubs' })
  findAll(
    @Args('category', { type: () => ClubCategory, nullable: true }) category?: ClubCategory,
    @Args('institutionId', { type: () => ID, nullable: true }) institutionId?: string,
  ) {
    return this.clubsService.findAll(category, institutionId);
  }

  @Query(() => Club, { name: 'club' })
  @UseGuards(OptionalAuthGuard)
  findOne(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user?: User,
  ) {
    return this.clubsService.findOneForUser(id, user?.id);
  }

  @Query(() => [Club], { name: 'searchClubs' })
  search(
    @Args('query') query: string,
    @Args('institutionId', { type: () => ID, nullable: true }) institutionId?: string,
  ) {
    return this.clubsService.search(query, institutionId);
  }

  @Query(() => [ClubMember])
  @UseGuards(JwtAuthGuard)
  pendingClubRequests(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.getPendingRequests(clubId, user.id);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  createClub(
    @Args('input') createClubInput: CreateClubInput,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.create(createClubInput, user.id, user.role);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  updateClub(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateClubInput: UpdateClubInput,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.update(id, updateClubInput, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeClub(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.remove(id, user.id);
  }

  // Membership mutations
  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  requestToJoinClub(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.requestToJoin(clubId, user.id, user.role, user.emailVerified);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  joinClubByInviteCode(
    @Args('inviteCode') inviteCode: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.joinByInviteCode(inviteCode, user.id, user.emailVerified, user.role);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  regenerateClubInviteCode(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.regenerateInviteCode(clubId, user.id);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  approveClubMember(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.approveMember(clubId, userId, user.id);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  rejectClubMember(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.rejectMember(clubId, userId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeClubMember(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.removeMember(clubId, userId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  leaveClub(
    @Args('clubId', { type: () => ID }) clubId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.leaveClub(clubId, user.id);
  }

  @Mutation(() => ClubMember)
  @UseGuards(JwtAuthGuard)
  updateClubMemberRole(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @Args('role', { type: () => ClubMemberRole }) role: ClubMemberRole,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.updateMemberRole(clubId, userId, role, user.id);
  }

  // Institution club approval
  @Query(() => [Club])
  @UseGuards(JwtAuthGuard)
  pendingClubsForInstitution(
    @Args('institutionId', { type: () => ID }) institutionId: string,
  ) {
    return this.clubsService.getPendingClubsForInstitution(institutionId);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  approveClub(
    @Args('clubId', { type: () => ID }) clubId: string,
  ) {
    return this.clubsService.approveClub(clubId);
  }

  @Mutation(() => Club)
  @UseGuards(JwtAuthGuard)
  rejectClub(
    @Args('clubId', { type: () => ID }) clubId: string,
  ) {
    return this.clubsService.rejectClub(clubId);
  }

  // Media mutations
  @Mutation(() => ClubMedia)
  @UseGuards(JwtAuthGuard)
  addClubMedia(
    @Args('clubId', { type: () => ID }) clubId: string,
    @Args('url') url: string,
    @Args('type', { type: () => ClubMediaType }) type: ClubMediaType,
    @Args('caption', { nullable: true }) caption: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.addMedia(clubId, url, type, user.id, caption);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeClubMedia(
    @Args('mediaId', { type: () => ID }) mediaId: string,
    @CurrentUser() user: User,
  ) {
    return this.clubsService.removeMedia(mediaId, user.id);
  }
}
