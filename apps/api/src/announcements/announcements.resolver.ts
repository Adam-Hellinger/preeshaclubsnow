import { Resolver, Query, Mutation, Args, ID, Subscription } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { Announcement } from './announcement.entity';
import { AnnouncementsService } from './announcements.service';
import { CreateAnnouncementInput } from './dto/create-announcement.input';
import { UpdateAnnouncementInput } from './dto/update-announcement.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

const pubSub = new PubSub();

@Resolver(() => Announcement)
export class AnnouncementsResolver {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @Query(() => [Announcement], { name: 'announcements' })
  findAll(@Args('clubId', { type: () => ID, nullable: true }) clubId?: string) {
    return this.announcementsService.findAll(clubId);
  }

  @Query(() => Announcement, { name: 'announcement' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.announcementsService.findOne(id);
  }

  @Mutation(() => Announcement)
  @UseGuards(JwtAuthGuard)
  async createAnnouncement(
    @Args('input') createAnnouncementInput: CreateAnnouncementInput,
    @CurrentUser() user: User,
  ) {
    const announcement = await this.announcementsService.create(
      createAnnouncementInput,
      user.id,
    );
    pubSub.publish('announcementCreated', { announcementCreated: announcement });
    return announcement;
  }

  @Mutation(() => Announcement)
  @UseGuards(JwtAuthGuard)
  updateAnnouncement(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateAnnouncementInput: UpdateAnnouncementInput,
  ) {
    return this.announcementsService.update(id, updateAnnouncementInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeAnnouncement(@Args('id', { type: () => ID }) id: string) {
    return this.announcementsService.remove(id);
  }

  @Mutation(() => Announcement)
  @UseGuards(JwtAuthGuard)
  toggleAnnouncementPin(@Args('id', { type: () => ID }) id: string) {
    return this.announcementsService.togglePin(id);
  }

  @Subscription(() => Announcement, {
    filter: (payload, variables) =>
      !variables.clubId || payload.announcementCreated.clubId === variables.clubId,
  })
  announcementCreated(
    @Args('clubId', { type: () => ID, nullable: true }) clubId?: string,
  ) {
    return pubSub.asyncIterator('announcementCreated');
  }
}
