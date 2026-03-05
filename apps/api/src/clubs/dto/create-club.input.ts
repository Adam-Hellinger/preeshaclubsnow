import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsEnum, IsUUID } from 'class-validator';
import { ClubCategory, ClubVisibility } from '../club.entity';

@InputType()
export class CreateClubInput {
  @Field()
  @IsNotEmpty()
  name: string;

  @Field()
  @IsNotEmpty()
  description: string;

  @Field({ nullable: true })
  @IsOptional()
  image?: string;

  @Field({ nullable: true })
  @IsOptional()
  logo?: string;

  @Field({ nullable: true })
  @IsOptional()
  meetingTime?: string;

  @Field({ nullable: true })
  @IsOptional()
  meetingLocation?: string;

  @Field(() => ClubCategory, { nullable: true })
  @IsOptional()
  @IsEnum(ClubCategory)
  category?: ClubCategory;

  @Field(() => ClubVisibility, { nullable: true })
  @IsOptional()
  @IsEnum(ClubVisibility)
  visibility?: ClubVisibility;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsUUID()
  institutionId?: string;
}
