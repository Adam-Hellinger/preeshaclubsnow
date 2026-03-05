import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  OneToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { Message } from './message.entity';
import { User } from '../users/user.entity';
import { Club } from '../clubs/club.entity';

export enum ChatRoomType {
  CLUB = 'CLUB',
  DIRECT = 'DIRECT',
  GROUP = 'GROUP',
}

registerEnumType(ChatRoomType, {
  name: 'ChatRoomType',
  description: 'Type of chat room',
});

@ObjectType()
@Entity('chat_rooms')
export class ChatRoom {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  name: string;

  @Field(() => ChatRoomType)
  @Column({
    type: 'enum',
    enum: ChatRoomType,
    default: ChatRoomType.GROUP,
  })
  type: ChatRoomType;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @Field(() => [Message])
  @OneToMany(() => Message, (message) => message.chatRoom)
  messages: Message[];

  @Field(() => [User])
  @ManyToMany(() => User)
  @JoinTable({
    name: 'chat_room_participants',
    joinColumn: { name: 'chatRoomId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'userId', referencedColumnName: 'id' },
  })
  participants: User[];

  @Field(() => Club, { nullable: true })
  @OneToOne(() => Club, (club) => club.chatRoom, { nullable: true })
  club?: Club;
}
