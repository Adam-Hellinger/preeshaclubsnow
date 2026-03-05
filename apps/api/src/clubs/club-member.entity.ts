import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { User } from '../users/user.entity';
import { Club } from './club.entity';
import { MembershipStatus } from '../institutions/institution-member.entity';

export enum ClubMemberRole {
  MEMBER = 'MEMBER',
  OFFICER = 'OFFICER',
  PRESIDENT = 'PRESIDENT',
}

registerEnumType(ClubMemberRole, {
  name: 'ClubMemberRole',
  description: 'Role of the member in the club',
});

@ObjectType()
@Entity('club_members')
@Unique(['user', 'club'])
export class ClubMember {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => ClubMemberRole)
  @Column({
    type: 'enum',
    enum: ClubMemberRole,
    default: ClubMemberRole.MEMBER,
  })
  role: ClubMemberRole;

  @Field(() => MembershipStatus)
  @Column({
    type: 'enum',
    enum: MembershipStatus,
    default: MembershipStatus.PENDING,
  })
  status: MembershipStatus;

  @Field()
  @CreateDateColumn()
  requestedAt: Date;

  @Field(() => Date, { nullable: true })
  @Column({ nullable: true })
  approvedAt?: Date;

  // Legacy field - keeping for backward compatibility
  @Field()
  get joinedAt(): Date {
    return this.approvedAt || this.requestedAt;
  }

  // Relations
  @Field(() => User)
  @ManyToOne(() => User, (user) => user.clubMemberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Field(() => Club)
  @ManyToOne(() => Club, (club) => club.members, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club: Club;

  @Column()
  clubId: string;
}
