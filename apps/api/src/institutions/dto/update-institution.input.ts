import { InputType, Field, PartialType, ID } from '@nestjs/graphql';
import { IsOptional, IsBoolean } from 'class-validator';
import { CreateInstitutionInput } from './create-institution.input';

@InputType()
export class UpdateInstitutionInput extends PartialType(CreateInstitutionInput) {
  @Field(() => ID)
  id: string;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  @IsBoolean()
  restrictClubsToMembers?: boolean;
}
