import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { ChatRoom } from './chat-room.entity';
import { MessagesService } from './messages.service';
import { MessagesResolver } from './messages.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Message, ChatRoom])],
  providers: [MessagesService, MessagesResolver],
  exports: [MessagesService],
})
export class MessagesModule {}
