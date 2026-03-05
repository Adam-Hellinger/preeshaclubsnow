import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { ClubMember } from './club-member.entity';
import { Announcement } from '../announcements/announcement.entity';
import { Event } from '../events/event.entity';
import { ChatRoom } from '../messages/chat-room.entity';
import { Institution } from '../institutions/institution.entity';
import { ClubMedia } from './club-media.entity';

export enum ClubCategory {
  ACADEMIC = 'ACADEMIC',
  ARTS = 'ARTS',
  SPORTS = 'SPORTS',
  TECHNOLOGY = 'TECHNOLOGY',
  COMMUNITY = 'COMMUNITY',
  OTHER = 'OTHER',
}

export enum ClubVisibility {
  PUBLIC_OPEN = 'PUBLIC_OPEN',
  PUBLIC_REQUEST = 'PUBLIC_REQUEST',
  RESTRICTED = 'RESTRICTED',
  PRIVATE = 'PRIVATE',
}

export enum ClubApprovalStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

registerEnumType(ClubCategory, {
  name: 'ClubCategory',
  description: 'Category of the club',
});

registerEnumType(ClubApprovalStatus, {
  name: 'ClubApprovalStatus',
  description: 'Whether the club has been approved by institution admins',
});

registerEnumType(ClubVisibility, {
  name: 'ClubVisibility',
  description:
    'PUBLIC_OPEN: anyone can see & join instantly. ' +
    'PUBLIC_REQUEST: anyone can see & request to join. ' +
    'RESTRICTED: page visible but internal content hidden to non-members, anyone can request. ' +
    'PRIVATE: only accessible via invite code.',
});

@ObjectType()
@Entity('clubs')
export class Club {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  name: string;

  @Field()
  @Column('text')
  description: string;

  @Field()
  @Column({ default: '' })
  image: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  logo?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  meetingTime?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  meetingLocation?: string;

  @Field(() => ClubCategory)
  @Column({
    type: 'enum',
    enum: ClubCategory,
    default: ClubCategory.OTHER,
  })
  category: ClubCategory;

  @Field(() => ClubVisibility)
  @Column({
    type: 'enum',
    enum: ClubVisibility,
    default: ClubVisibility.PUBLIC_REQUEST,
  })
  visibility: ClubVisibility;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  inviteCode?: string;

  @Field()
  @Column({ default: true })
  isActive: boolean;

  @Field(() => ClubApprovalStatus)
  @Column({
    type: 'enum',
    enum: ClubApprovalStatus,
    default: ClubApprovalStatus.APPROVED,
  })
  approvalStatus: ClubApprovalStatus;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @Field(() => Institution, { nullable: true })
  @ManyToOne(() => Institution, (institution) => institution.clubs, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'institutionId' })
  institution?: Institution;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  institutionId?: string;

  @Field(() => [ClubMember])
  @OneToMany(() => ClubMember, (member) => member.club, { cascade: true })
  members: ClubMember[];

  @Field(() => [ClubMedia])
  @OneToMany(() => ClubMedia, (media) => media.club, { cascade: true })
  media: ClubMedia[];

  @Field(() => [Announcement])
  @OneToMany(() => Announcement, (announcement) => announcement.club)
  announcements: Announcement[];

  @Field(() => [Event])
  @OneToMany(() => Event, (event) => event.club)
  events: Event[];

  @OneToOne(() => ChatRoom, (chatRoom) => chatRoom.club)
  @JoinColumn()
  chatRoom: ChatRoom;

  // Computed field
  @Field(() => Number)
  get memberCount(): number {
    return this.members?.length || 0;
  }
}
