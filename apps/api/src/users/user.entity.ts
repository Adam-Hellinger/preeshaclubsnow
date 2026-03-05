import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { ObjectType, Field, ID, Int, registerEnumType } from '@nestjs/graphql';
import { ClubMember } from '../clubs/club-member.entity';
import { Message } from '../messages/message.entity';
import { Announcement } from '../announcements/announcement.entity';
import { Event } from '../events/event.entity';
import { InstitutionMember } from '../institutions/institution-member.entity';

export enum UserRole {
  STUDENT = 'STUDENT',
  CLUB_LEADER = 'CLUB_LEADER',
  INSTITUTION_ADMIN = 'INSTITUTION_ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

registerEnumType(UserRole, {
  name: 'UserRole',
  description: 'User role in the system',
});

@ObjectType()
@Entity('users')
export class User {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  email: string;

  @Field()
  @Column()
  firstName: string;

  @Field()
  @Column()
  lastName: string;

  @Column({ select: false })
  passwordHash: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  avatar?: string;

  @Field(() => UserRole)
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role: UserRole;

  @Field({ nullable: true })
  @Column({ nullable: true })
  googleId?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  displayName?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  pronouns?: string;

  @Field(() => String, { nullable: true })
  @Column({ type: 'text', nullable: true })
  bio?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  major?: string;

  @Field(() => Int, { nullable: true })
  @Column({ type: 'int', nullable: true })
  graduationYear?: number;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  linkedIn?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  instagram?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  website?: string;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: false })
  showEmail: boolean;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: true })
  showPronouns: boolean;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: true })
  showMajor: boolean;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: true })
  showGraduationYear: boolean;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: true })
  showSocials: boolean;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: false })
  emailVerified: boolean;

  @Column({ nullable: true, select: false })
  emailVerificationToken?: string;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: false })
  mfaEnabled: boolean;

  @Column({ nullable: true, select: false })
  mfaCode?: string;

  @Column({ type: 'datetime', nullable: true, select: false })
  mfaCodeExpiresAt?: Date;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @Field(() => [ClubMember], { nullable: true })
  @OneToMany(() => ClubMember, (member) => member.user)
  clubMemberships: ClubMember[];

  @OneToMany(() => InstitutionMember, (member) => member.user)
  institutionMemberships: InstitutionMember[];

  @OneToMany(() => Message, (message) => message.sender)
  messages: Message[];

  @OneToMany(() => Announcement, (announcement) => announcement.author)
  announcements: Announcement[];

  @OneToMany(() => Event, (event) => event.createdBy)
  createdEvents: Event[];

  @ManyToMany(() => Event, (event) => event.attendees)
  attendingEvents: Event[];

  // Computed field
  @Field()
  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
