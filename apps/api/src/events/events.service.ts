import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Event } from './event.entity';
import { CreateEventInput } from './dto/create-event.input';
import { UpdateEventInput } from './dto/update-event.input';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
  ) {}

  async findAll(clubId?: string): Promise<Event[]> {
    const query = this.eventRepository
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.club', 'club')
      .leftJoinAndSelect('event.createdBy', 'createdBy')
      .leftJoinAndSelect('event.attendees', 'attendees')
      .orderBy('event.startDate', 'ASC');

    if (clubId) {
      query.where('event.clubId = :clubId', { clubId });
    }

    return query.getMany();
  }

  async findUpcoming(limit = 10): Promise<Event[]> {
    return this.eventRepository.find({
      where: {
        startDate: MoreThanOrEqual(new Date()),
      },
      relations: ['club', 'createdBy', 'attendees'],
      order: { startDate: 'ASC' },
      take: limit,
    });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<Event[]> {
    return this.eventRepository.find({
      where: [
        { startDate: Between(startDate, endDate) },
        { endDate: Between(startDate, endDate) },
        {
          startDate: LessThanOrEqual(startDate),
          endDate: MoreThanOrEqual(endDate),
        },
      ],
      relations: ['club', 'createdBy', 'attendees'],
      order: { startDate: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['club', 'createdBy', 'attendees'],
    });
    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
    return event;
  }

  async create(createEventInput: CreateEventInput, createdById: string): Promise<Event> {
    const event = this.eventRepository.create({
      ...createEventInput,
      createdById,
    });
    const saved = await this.eventRepository.save(event);
    return this.findOne(saved.id);
  }

  async update(id: string, updateEventInput: UpdateEventInput): Promise<Event> {
    const event = await this.findOne(id);
    Object.assign(event, updateEventInput);
    return this.eventRepository.save(event);
  }

  async remove(id: string): Promise<boolean> {
    const event = await this.findOne(id);
    await this.eventRepository.remove(event);
    return true;
  }

  async rsvp(eventId: string, userId: string): Promise<Event> {
    await this.eventRepository
      .createQueryBuilder()
      .relation(Event, 'attendees')
      .of(eventId)
      .add(userId);
    return this.findOne(eventId);
  }

  async cancelRsvp(eventId: string, userId: string): Promise<Event> {
    await this.eventRepository
      .createQueryBuilder()
      .relation(Event, 'attendees')
      .of(eventId)
      .remove(userId);
    return this.findOne(eventId);
  }

  async isAttending(eventId: string, userId: string): Promise<boolean> {
    const event = await this.eventRepository.findOne({
      where: { id: eventId },
      relations: ['attendees'],
    });
    return event?.attendees?.some((attendee) => attendee.id === userId) || false;
  }
}
