
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Verification } from './verification.entity';
import { VerificationsService } from './verifications.service';
import { VerificationsController } from './verifications.controller';

import { ApplicationDocument } from '../application-documents/application-document.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Verification,
      ApplicationDocument,
      User,
    ]),
  ],
  controllers: [VerificationsController],
  providers: [VerificationsService],
  exports: [VerificationsService],
})
export class VerificationsModule {}
