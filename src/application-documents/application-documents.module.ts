import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationDocument } from './application-document.entity';
import { ApplicationDocumentsService } from './application-documents.service';
import { ApplicationDocumentsController } from './application-documents.controller';
import { Application } from '../applications/applicaton.entity';
import { ScholarshipRequirement } from '../scholarship-requirements/scholarship-requirements.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ApplicationDocument,
      Application,
      ScholarshipRequirement,
    ]),
  ],
  controllers: [ApplicationDocumentsController],
  providers: [ApplicationDocumentsService],
  exports: [ApplicationDocumentsService],
})
export class ApplicationDocumentsModule {}