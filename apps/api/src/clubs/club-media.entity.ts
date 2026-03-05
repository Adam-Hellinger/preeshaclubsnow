import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { Club } from './club.entity';
import { User } from '../users/user.entity';

export enum ClubMediaType {
  LOGO = 'LOGO',
  COVER = 'COVER',
  GALLERY = 'GALLERY',
}

registerEnumType(ClubMediaType, {
  name: 'ClubMediaType',
  description: 'Type of club media',
});

@ObjectType()
@Entity('club_media')
export class ClubMedia {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  url: string;

  @Field(() => ClubMediaType)
  @Column({
    type: 'enum',
    enum: ClubMediaType,
    default: ClubMediaType.GALLERY,
  })
  type: ClubMediaType;

  @Field()
  @Column({ default: false })
  isPrimary: boolean;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  caption?: string;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  // Relations
  @Field(() => Club)
  @ManyToOne(() => Club, (club) => club.media, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clubId' })
  club: Club;

  @Column()
  clubId: string;

  @Field(() => User, { nullable: true })
  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'uploadedById' })
  uploadedBy?: User;

  @Column({ nullable: true })
  uploadedById?: string;
}
