
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Disbursement } from './disbursement.entity';
import { DisbursementsService } from './disbursements.service';
import { DisbursementsController } from './disbursements.controller';

import { ScholarshipRecipient } from '../scholarship-recipients/scholarship-recipient.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Disbursement,
      ScholarshipRecipient,
    ]),
  ],
  controllers: [DisbursementsController],
  providers: [DisbursementsService],
  exports: [DisbursementsService],
})
export class DisbursementsModule {}
