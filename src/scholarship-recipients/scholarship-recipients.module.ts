
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ScholarshipRecipient } from './scholarship-recipient.entity';
import { ScholarshipRecipientsService } from './scholarship-recipients.service';
import { ScholarshipRecipientsController } from './scholarship-recipients.controller';

import { Application } from '../applications/applicaton.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ScholarshipRecipient,
      Application,
    ]),
  ],
  controllers: [ScholarshipRecipientsController],
  providers: [ScholarshipRecipientsService],
  exports: [ScholarshipRecipientsService],
})
export class ScholarshipRecipientsModule {}
