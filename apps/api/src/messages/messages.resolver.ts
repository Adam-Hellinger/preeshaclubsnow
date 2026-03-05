import { Resolver, Query, Mutation, Args, ID, Subscription } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';
import { Message } from './message.entity';
import { ChatRoom } from './chat-room.entity';
import { MessagesService } from './messages.service';
import { SendMessageInput } from './dto/send-message.input';
import { CreateChatRoomInput } from './dto/create-chat-room.input';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { User } from '../users/user.entity';

const pubSub = new PubSub();

@Resolver(() => Message)
export class MessagesResolver {
  constructor(private readonly messagesService: MessagesService) {}

  @Query(() => [User], { name: 'messageableUsers' })
  @UseGuards(JwtAuthGuard)
  findMessageableUsers(@CurrentUser() user: User) {
    return this.messagesService.findMessageableUsers(user.id);
  }

  @Query(() => [ChatRoom], { name: 'myChatRooms' })
  @UseGuards(JwtAuthGuard)
  findMyChatRooms(@CurrentUser() user: User) {
    return this.messagesService.findAllChatRooms(user.id);
  }

  @Query(() => ChatRoom, { name: 'chatRoom' })
  @UseGuards(JwtAuthGuard)
  findChatRoom(@Args('id', { type: () => ID }) id: string) {
    return this.messagesService.findChatRoom(id);
  }

  // Message queries
  @Query(() => [Message], { name: 'messages' })
  @UseGuards(JwtAuthGuard)
  findMessages(
    @Args('chatRoomId', { type: () => ID }) chatRoomId: string,
    @Args('limit', { nullable: true, defaultValue: 50 }) limit: number,
    @Args('offset', { nullable: true, defaultValue: 0 }) offset: number,
  ) {
    return this.messagesService.findMessages(chatRoomId, limit, offset);
  }

  // Chat Room mutations
  @Mutation(() => ChatRoom)
  @UseGuards(JwtAuthGuard)
  createChatRoom(
    @Args('input') createChatRoomInput: CreateChatRoomInput,
    @CurrentUser() user: User,
  ) {
    return this.messagesService.createChatRoom(createChatRoomInput, user.id);
  }

  @Mutation(() => ChatRoom)
  @UseGuards(JwtAuthGuard)
  getOrCreateDirectChat(
    @Args('userId', { type: () => ID }) userId: string,
    @CurrentUser() currentUser: User,
  ) {
    return this.messagesService.findOrCreateDirectChat(currentUser.id, userId);
  }

  @Mutation(() => ChatRoom)
  @UseGuards(JwtAuthGuard)
  addChatRoomParticipant(
    @Args('chatRoomId', { type: () => ID }) chatRoomId: string,
    @Args('userId', { type: () => ID }) userId: string,
  ) {
    return this.messagesService.addParticipant(chatRoomId, userId);
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  leaveChatRoom(
    @Args('chatRoomId', { type: () => ID }) chatRoomId: string,
    @CurrentUser() user: User,
  ) {
    return this.messagesService.removeParticipant(chatRoomId, user.id);
  }

  // Message mutations
  @Mutation(() => Message)
  @UseGuards(JwtAuthGuard)
  async sendMessage(
    @Args('input') sendMessageInput: SendMessageInput,
    @CurrentUser() user: User,
  ) {
    const message = await this.messagesService.sendMessage(sendMessageInput, user.id);
    pubSub.publish('messageReceived', { messageReceived: message });
    return message;
  }

  @Mutation(() => Boolean)
  @UseGuards(JwtAuthGuard)
  deleteMessage(@Args('id', { type: () => ID }) id: string) {
    return this.messagesService.deleteMessage(id);
  }

  // Subscriptions
  @Subscription(() => Message, {
    filter: (payload, variables) =>
      payload.messageReceived.chatRoomId === variables.chatRoomId,
  })
  messageReceived(@Args('chatRoomId', { type: () => ID }) chatRoomId: string) {
    return pubSub.asyncIterator('messageReceived');
  }
}
