import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Message } from './message.entity';
import { ChatRoom, ChatRoomType } from './chat-room.entity';
import { SendMessageInput } from './dto/send-message.input';
import { CreateChatRoomInput } from './dto/create-chat-room.input';
import { User } from '../users/user.entity';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(ChatRoom)
    private readonly chatRoomRepository: Repository<ChatRoom>,
    private readonly dataSource: DataSource,
  ) {}

  // Chat Room methods
  async findAllChatRooms(userId: string): Promise<ChatRoom[]> {
    return this.chatRoomRepository
      .createQueryBuilder('chatRoom')
      .leftJoinAndSelect('chatRoom.participants', 'participants')
      .leftJoinAndSelect('chatRoom.club', 'club')
      .where('participants.id = :userId', { userId })
      .orderBy('chatRoom.createdAt', 'DESC')
      .getMany();
  }

  async findChatRoom(id: string): Promise<ChatRoom> {
    const chatRoom = await this.chatRoomRepository.findOne({
      where: { id },
      relations: ['participants', 'club', 'messages', 'messages.sender'],
    });
    if (!chatRoom) {
      throw new NotFoundException(`Chat room with ID ${id} not found`);
    }
    return chatRoom;
  }

  async createChatRoom(
    createChatRoomInput: CreateChatRoomInput,
    creatorId: string,
  ): Promise<ChatRoom> {
    const chatRoom = this.chatRoomRepository.create({
      name: createChatRoomInput.name,
      type: createChatRoomInput.type || ChatRoomType.GROUP,
    });
    const saved = await this.chatRoomRepository.save(chatRoom);

    // Add creator as participant
    await this.addParticipant(saved.id, creatorId);

    // Add other participants
    if (createChatRoomInput.participantIds) {
      for (const participantId of createChatRoomInput.participantIds) {
        await this.addParticipant(saved.id, participantId);
      }
    }

    return this.findChatRoom(saved.id);
  }

  async findMessageableUsers(userId: string): Promise<User[]> {
    const rows = await this.dataSource.query(
      `
      SELECT DISTINCT u.id, u."firstName", u."lastName", u.avatar, u."displayName"
      FROM users u
      WHERE u.id != $1
        AND (
          u.id IN (
            SELECT im2."userId"
            FROM institution_members im1
            JOIN institution_members im2 ON im1."institutionId" = im2."institutionId"
            WHERE im1."userId" = $1
              AND im1.status = 'APPROVED'
              AND im2.status = 'APPROVED'
              AND im2."userId" != $1
          )
          OR u.id IN (
            SELECT cm2."userId"
            FROM club_members cm1
            JOIN club_members cm2 ON cm1."clubId" = cm2."clubId"
            WHERE cm1."userId" = $1
              AND cm1.status = 'APPROVED'
              AND cm2.status = 'APPROVED'
              AND cm2."userId" != $1
          )
        )
      ORDER BY u."firstName", u."lastName"
      `,
      [userId],
    );
    return rows;
  }

  async usersShareMembership(userId1: string, userId2: string): Promise<boolean> {
    const result = await this.dataSource.query(
      `
      SELECT 1 WHERE EXISTS (
        SELECT 1
        FROM institution_members im1
        JOIN institution_members im2 ON im1."institutionId" = im2."institutionId"
        WHERE im1."userId" = $1 AND im2."userId" = $2
          AND im1.status = 'APPROVED' AND im2.status = 'APPROVED'
      )
      OR EXISTS (
        SELECT 1
        FROM club_members cm1
        JOIN club_members cm2 ON cm1."clubId" = cm2."clubId"
        WHERE cm1."userId" = $1 AND cm2."userId" = $2
          AND cm1.status = 'APPROVED' AND cm2.status = 'APPROVED'
      )
      `,
      [userId1, userId2],
    );
    return result.length > 0;
  }

  async findOrCreateDirectChat(userId1: string, userId2: string): Promise<ChatRoom> {
    const existingChat = await this.chatRoomRepository
      .createQueryBuilder('chatRoom')
      .leftJoinAndSelect('chatRoom.participants', 'participants')
      .where('chatRoom.type = :type', { type: ChatRoomType.DIRECT })
      .andWhere(
        `chatRoom.id IN (
          SELECT cr.id FROM chat_rooms cr
          INNER JOIN chat_room_participants crp1 ON cr.id = crp1."chatRoomId"
          INNER JOIN chat_room_participants crp2 ON cr.id = crp2."chatRoomId"
          WHERE crp1."userId" = :userId1 AND crp2."userId" = :userId2
        )`,
        { userId1, userId2 },
      )
      .getOne();

    if (existingChat) {
      return existingChat;
    }

    const canMessage = await this.usersShareMembership(userId1, userId2);
    if (!canMessage) {
      throw new ForbiddenException(
        'You can only message users who share an institution or club with you.',
      );
    }

    return this.createChatRoom(
      {
        name: 'Direct Message',
        type: ChatRoomType.DIRECT,
        participantIds: [userId2],
      },
      userId1,
    );
  }

  async addParticipant(chatRoomId: string, userId: string): Promise<ChatRoom> {
    await this.chatRoomRepository
      .createQueryBuilder()
      .relation(ChatRoom, 'participants')
      .of(chatRoomId)
      .add(userId);
    return this.findChatRoom(chatRoomId);
  }

  async removeParticipant(chatRoomId: string, userId: string): Promise<boolean> {
    await this.chatRoomRepository
      .createQueryBuilder()
      .relation(ChatRoom, 'participants')
      .of(chatRoomId)
      .remove(userId);
    return true;
  }

  // Message methods
  async findMessages(chatRoomId: string, limit = 50, offset = 0): Promise<Message[]> {
    return this.messageRepository.find({
      where: { chatRoomId },
      relations: ['sender'],
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });
  }

  async sendMessage(
    sendMessageInput: SendMessageInput,
    senderId: string,
  ): Promise<Message> {
    const message = this.messageRepository.create({
      ...sendMessageInput,
      senderId,
    });
    const saved = await this.messageRepository.save(message);
    return this.messageRepository.findOne({
      where: { id: saved.id },
      relations: ['sender', 'chatRoom'],
    }) as Promise<Message>;
  }

  async deleteMessage(id: string): Promise<boolean> {
    const message = await this.messageRepository.findOne({ where: { id } });
    if (!message) {
      throw new NotFoundException(`Message with ID ${id} not found`);
    }
    await this.messageRepository.remove(message);
    return true;
  }
}
