import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Club } from './club.entity';
import { ClubMember } from './club-member.entity';
import { ClubMedia } from './club-media.entity';
import { ClubsService } from './clubs.service';
import { ClubsResolver } from './clubs.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Club, ClubMember, ClubMedia])],
  providers: [ClubsService, ClubsResolver],
  exports: [ClubsService],
})
export class ClubsModule {}
