import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateClubInput } from './create-club.input';

@InputType()
export class UpdateClubInput extends PartialType(CreateClubInput) {
  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  image?: string;

  @Field({ nullable: true })
  meetingTime?: string;

  @Field({ nullable: true })
  meetingLocation?: string;

  @Field({ nullable: true })
  isActive?: boolean;
}
