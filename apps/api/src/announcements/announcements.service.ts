import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Announcement } from './announcement.entity';
import { CreateAnnouncementInput } from './dto/create-announcement.input';
import { UpdateAnnouncementInput } from './dto/update-announcement.input';

@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement)
    private readonly announcementRepository: Repository<Announcement>,
  ) {}

  async findAll(clubId?: string): Promise<Announcement[]> {
    const query = this.announcementRepository
      .createQueryBuilder('announcement')
      .leftJoinAndSelect('announcement.author', 'author')
      .leftJoinAndSelect('announcement.club', 'club')
      .orderBy('announcement.pinned', 'DESC')
      .addOrderBy('announcement.createdAt', 'DESC');

    if (clubId) {
      query.where('announcement.clubId = :clubId', { clubId });
    }

    return query.getMany();
  }

  async findOne(id: string): Promise<Announcement> {
    const announcement = await this.announcementRepository.findOne({
      where: { id },
      relations: ['author', 'club'],
    });
    if (!announcement) {
      throw new NotFoundException(`Announcement with ID ${id} not found`);
    }
    return announcement;
  }

  async create(
    createAnnouncementInput: CreateAnnouncementInput,
    authorId: string,
  ): Promise<Announcement> {
    const announcement = this.announcementRepository.create({
      ...createAnnouncementInput,
      authorId,
    });
    const saved = await this.announcementRepository.save(announcement);
    return this.findOne(saved.id);
  }

  async update(
    id: string,
    updateAnnouncementInput: UpdateAnnouncementInput,
  ): Promise<Announcement> {
    const announcement = await this.findOne(id);
    Object.assign(announcement, updateAnnouncementInput);
    return this.announcementRepository.save(announcement);
  }

  async remove(id: string): Promise<boolean> {
    const announcement = await this.findOne(id);
    await this.announcementRepository.remove(announcement);
    return true;
  }

  async togglePin(id: string): Promise<Announcement> {
    const announcement = await this.findOne(id);
    announcement.pinned = !announcement.pinned;
    return this.announcementRepository.save(announcement);
  }
}
