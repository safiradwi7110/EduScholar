import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Scholarship } from './scholarships.entity';
import { ScholarshipProvider } from '../scholarship-providers/scholarship-provider.entity';
import { User } from '../users/user.entity';

import { ScholarshipsService } from './scholarships.service';
import { ScholarshipsController } from './scholarships.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Scholarship,
      ScholarshipProvider,
      User,
    ]),
  ],
  providers: [ScholarshipsService],
  exports: [ScholarshipsService],
  controllers: [ScholarshipsController],
})
export class ScholarshipsModule {}