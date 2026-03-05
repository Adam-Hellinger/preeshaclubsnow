import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

@InputType()
export class CreateEventInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field()
  @IsNotEmpty()
  description: string;

  @Field()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @Field()
  @IsDate()
  @Type(() => Date)
  endDate: Date;

  @Field({ nullable: true })
  @IsOptional()
  location?: string;

  @Field(() => ID)
  @IsNotEmpty()
  clubId: string;
}
