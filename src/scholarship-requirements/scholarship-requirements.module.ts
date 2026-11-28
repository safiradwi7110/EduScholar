
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Scholarship } from '../scholarships/scholarships.entity';
import { ScholarshipRequirementsService } from './scholarship-requirements.service';
import { ScholarshipRequirementsController } from './scholarship-requirements.controller';
import { ScholarshipRequirement } from './scholarship-requirements.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ScholarshipRequirement,
      Scholarship,
    ]),
  ],
  providers: [ScholarshipRequirementsService],
  controllers: [ScholarshipRequirementsController],
  exports: [ScholarshipRequirementsService],
})
export class ScholarshipRequirementsModule {}
