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
import { Institution } from './institution.entity';

export enum InstitutionMemberRole {
  MEMBER = 'MEMBER',
  MODERATOR = 'MODERATOR',
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
}

export enum MembershipStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

registerEnumType(InstitutionMemberRole, {
  name: 'InstitutionMemberRole',
  description: 'Role of the member in the institution',
});

registerEnumType(MembershipStatus, {
  name: 'MembershipStatus',
  description: 'Status of membership request',
});

@ObjectType()
@Entity('institution_members')
@Unique(['user', 'institution'])
export class InstitutionMember {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field(() => InstitutionMemberRole)
  @Column({
    type: 'enum',
    enum: InstitutionMemberRole,
    default: InstitutionMemberRole.MEMBER,
  })
  role: InstitutionMemberRole;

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

  // Relations
  @Field(() => User)
  @ManyToOne(() => User, (user) => user.institutionMemberships, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @Field(() => Institution)
  @ManyToOne(() => Institution, (institution) => institution.members, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'institutionId' })
  institution: Institution;

  @Column()
  institutionId: string;
}
