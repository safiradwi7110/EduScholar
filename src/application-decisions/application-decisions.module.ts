
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ApplicationDecision } from './application-decision.entity';
import { ApplicationDecisionsService } from './application-decisions.service';
import { ApplicationDecisionsController } from './application-decisions.controller';

import { Application } from '../applications/applicaton.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ApplicationDecision,
      Application,
      User,
    ]),
  ],
  controllers: [ApplicationDecisionsController],
  providers: [ApplicationDecisionsService],
  exports: [ApplicationDecisionsService],
})
export class ApplicationDecisionsModule {}
