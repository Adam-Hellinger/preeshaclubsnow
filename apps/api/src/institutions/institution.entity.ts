import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { InstitutionMember } from './institution-member.entity';
import { Club } from '../clubs/club.entity';
import { User } from '../users/user.entity';

export enum InstitutionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

registerEnumType(InstitutionStatus, {
  name: 'InstitutionStatus',
  description: 'Approval status for an institution',
});

@ObjectType()
@Entity('institutions')
export class Institution {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column({ unique: true })
  name: string;

  @Field()
  @Column({ unique: true })
  slug: string;

  @Field()
  @Column('text')
  description: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  logo?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  domain?: string;

  @Field(() => Boolean)
  @Column({ type: 'boolean', default: false })
  restrictClubsToMembers: boolean;

  @Field()
  @Column({ default: true })
  isActive: boolean;

  @Field(() => InstitutionStatus)
  @Column({
    type: 'enum',
    enum: InstitutionStatus,
    default: InstitutionStatus.APPROVED,
  })
  status: InstitutionStatus;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  rejectionReason?: string;

  @Field(() => Date, { nullable: true })
  @Column({ nullable: true })
  reviewedAt?: Date;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  reviewedById?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  createdById?: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'reviewedById' })
  reviewedBy?: User;

  @Field(() => User, { nullable: true })
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'createdById' })
  createdBy?: User;

  @Field(() => [InstitutionMember])
  @OneToMany(() => InstitutionMember, (member) => member.institution, { cascade: true })
  members: InstitutionMember[];

  @Field(() => [Club])
  @OneToMany(() => Club, (club) => club.institution)
  clubs: Club[];

  // Computed fields
  @Field(() => Number)
  get memberCount(): number {
    return this.members?.filter(m => m.status === 'APPROVED').length || 0;
  }

  @Field(() => Number)
  get clubCount(): number {
    return this.clubs?.length || 0;
  }
}
