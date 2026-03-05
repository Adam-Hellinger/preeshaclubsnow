import { ObjectType, Field } from '@nestjs/graphql';
import { User } from '../../users/user.entity';

@ObjectType()
export class AuthPayload {
  @Field()
  accessToken: string;

  @Field()
  refreshToken: string;

  @Field(() => User)
  user: User;

  @Field(() => Boolean)
  mfaRequired: boolean;

  @Field(() => String, { nullable: true })
  mfaToken?: string;
}
