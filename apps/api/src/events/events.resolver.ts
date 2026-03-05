import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { Event } from './event.entity';
import { EventsService } from './events.service';
import { CreateEventInput } from './dto/create-event.input';
import { UpdateEventInput } from './dto/update-event.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Resolver(() => Event)
export class EventsResolver {
  constructor(private readonly eventsService: EventsService) {}

  @Query(() => [Event], { name: 'events' })
  findAll(@Args('clubId', { type: () => ID, nullable: true }) clubId?: string) {
    return this.eventsService.findAll(clubId);
  }

  @Query(() => [Event], { name: 'upcomingEvents' })
  findUpcoming(@Args('limit', { nullable: true, defaultValue: 10 }) limit: number) {
    return this.eventsService.findUpcoming(limit);
  }

  @Query(() => [Event], { name: 'eventsByDateRange' })
  findByDateRange(
    @Args('startDate') startDate: Date,
    @Args('endDate') endDate: Date,
  ) {
    return this.eventsService.findByDateRange(startDate, endDate);
  }

  @Query(() => Event, { name: 'event' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.eventsService.findOne(id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  createEvent(
    @Args('input') createEventInput: CreateEventInput,
    @CurrentUser() user: User,
  ) {
    return this.eventsService.create(createEventInput, user.id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  updateEvent(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateEventInput: UpdateEventInput,
  ) {
    return this.eventsService.update(id, updateEventInput);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  removeEvent(@Args('id', { type: () => ID }) id: string) {
    return this.eventsService.remove(id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  rsvpToEvent(
    @Args('eventId', { type: () => ID }) eventId: string,
    @CurrentUser() user: User,
  ) {
    return this.eventsService.rsvp(eventId, user.id);
  }

  @Mutation(() => Event)
  @UseGuards(JwtAuthGuard)
  cancelEventRsvp(
    @Args('eventId', { type: () => ID }) eventId: string,
    @CurrentUser() user: User,
  ) {
    return this.eventsService.cancelRsvp(eventId, user.id);
  }
}
