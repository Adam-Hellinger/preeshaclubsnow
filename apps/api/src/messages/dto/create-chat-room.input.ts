import { InputType, Field, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsOptional, IsEnum, IsArray } from 'class-validator';
import { ChatRoomType } from '../chat-room.entity';

@InputType()
export class CreateChatRoomInput {
  @Field()
  @IsNotEmpty()
  name: string;

  @Field(() => ChatRoomType, { nullable: true })
  @IsOptional()
  @IsEnum(ChatRoomType)
  type?: ChatRoomType;

  @Field(() => [ID], { nullable: true })
  @IsOptional()
  @IsArray()
  participantIds?: string[];
}
