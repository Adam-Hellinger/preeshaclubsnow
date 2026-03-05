import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class SendMessageInput {
  @Field()
  @IsNotEmpty()
  content: string;

  @Field(() => ID)
  @IsNotEmpty()
  chatRoomId: string;
}
