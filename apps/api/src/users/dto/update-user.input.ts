import { InputType, Field, PartialType, Int } from '@nestjs/graphql';
import { IsOptional, IsString, IsInt, IsBoolean } from 'class-validator';
import { CreateUserInput } from './create-user.input';

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  firstName?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  lastName?: string;

  @Field({ nullable: true })
  @IsOptional()
  avatar?: string;

  @Field({ nullable: true })
  @IsOptional()
  password?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  displayName?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  pronouns?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  bio?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  major?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  graduationYear?: number;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  linkedIn?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  instagram?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  website?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  showEmail?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  showPronouns?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  showMajor?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  showGraduationYear?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  showSocials?: boolean;

  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  mfaEnabled?: boolean;
}
