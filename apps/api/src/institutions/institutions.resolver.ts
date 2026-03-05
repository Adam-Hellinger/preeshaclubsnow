import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards, ForbiddenException } from '@nestjs/common';
import { Institution } from './institution.entity';
import { InstitutionMember, InstitutionMemberRole } from './institution-member.entity';
import { InstitutionsService } from './institutions.service';
import { CreateInstitutionInput } from './dto/create-institution.input';
import { UpdateInstitutionInput } from './dto/update-institution.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User, UserRole } from '../users/user.entity';

@Resolver(() => Institution)
export class InstitutionsResolver {
  constructor(private readonly institutionsService: InstitutionsService) {}

  private ensureSuperAdmin(user: User) {
    if (user.role !== UserRole.SUPER_ADMIN) {
      throw new ForbiddenException('Only Super Admins can perform this action');
    }
  }

  @Query(() => [Institution])
  async institutions(): Promise<Institution[]> {
    return this.institutionsService.findAll();
  }

  @Query(() => Institution)
  async institution(@Args('id', { type: () => ID }) id: string): Promise<Institution> {
    return this.institutionsService.findOne(id);
  }

  @Query(() => Institution)
  async institutionBySlug(@Args('slug') slug: string): Promise<Institution> {
    return this.institutionsService.findBySlug(slug);
  }

  @Query(() => [Institution])
  @UseGuards(JwtAuthGuard)
  async myInstitutions(@CurrentUser() user: User): Promise<Institution[]> {
    return this.institutionsService.findUserInstitutions(user.id);
  }

  @Query(() => [Institution])
  @UseGuards(JwtAuthGuard)
  async pendingInstitutions(@CurrentUser() user: User): Promise<Institution[]> {
    this.ensureSuperAdmin(user);
    return this.institutionsService.findAllPending();
  }

  @Query(() => [Institution])
  @UseGuards(JwtAuthGuard)
  async myInstitutionRequests(@CurrentUser() user: User): Promise<Institution[]> {
    return this.institutionsService.findMyInstitutionRequests(user.id);
  }

  @Query(() => [InstitutionMember])
  @UseGuards(JwtAuthGuard)
  async pendingInstitutionRequests(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember[]> {
    return this.institutionsService.getPendingRequests(institutionId, user.id);
  }

  @Mutation(() => Institution)
  @UseGuards(JwtAuthGuard)
  async createInstitution(
    @Args('input') input: CreateInstitutionInput,
    @CurrentUser() user: User,
  ): Promise<Institution> {
    return this.institutionsService.create(input, user.id);
  }

  @Mutation(() => Institution)
  @UseGuards(JwtAuthGuard)
  async updateInstitution(
    @Args('input') input: UpdateInstitutionInput,
    @CurrentUser() user: User,
  ): Promise<Institution> {
    return this.institutionsService.update(input, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async deleteInstitution(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: User,
  ): Promise<boolean> {
    return this.institutionsService.remove(id, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async requestToJoinInstitution(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.requestToJoin(institutionId, user.id, user.role);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async approveInstitutionMember(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.approveMember(institutionId, userId, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async rejectInstitutionMember(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.rejectMember(institutionId, userId, user.id);
  }

  @Mutation(() => InstitutionMember)
  @UseGuards(JwtAuthGuard)
  async updateInstitutionMemberRole(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @Args('role', { type: () => InstitutionMemberRole }) role: InstitutionMemberRole,
    @CurrentUser() user: User,
  ): Promise<InstitutionMember> {
    return this.institutionsService.updateMemberRole(institutionId, userId, role, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async removeInstitutionMember(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() user: User,
  ): Promise<boolean> {
    return this.institutionsService.removeMember(institutionId, userId, user.id);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  async leaveInstitution(
    @Args('institutionId', { type: () => ID }) institutionId: string,
    @CurrentUser() user: User,
  ): Promise<boolean> {
    return this.institutionsService.leaveInstitution(institutionId, user.id);
  }

  @Mutation(() => Institution)
  @UseGuards(JwtAuthGuard)
  async approveInstitution(
    @Args('id', { type: () => ID }) id: string,
    @CurrentUser() user: User,
  ): Promise<Institution> {
    this.ensureSuperAdmin(user);
    return this.institutionsService.approveInstitution(id, user.id);
  }

  @Mutation(() => Institution)
  @UseGuards(JwtAuthGuard)
  async rejectInstitution(
    @Args('id', { type: () => ID }) id: string,
    @Args('reason') reason: string,
    @CurrentUser() user: User,
  ): Promise<Institution> {
    this.ensureSuperAdmin(user);
    return this.institutionsService.rejectInstitution(id, user.id, reason);
  }
}
