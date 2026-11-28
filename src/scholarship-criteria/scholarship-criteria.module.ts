
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ScholarshipCriteria } from './scholarship-criteria.entity';
import { Scholarship } from '../scholarships/scholarships.entity';

import { ScholarshipCriteriaService } from './scholarship-criteria.service';
import { ScholarshipCriteriaController } from './scholarship-criteria.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ScholarshipCriteria,
      Scholarship,
    ]),
  ],
  providers: [ScholarshipCriteriaService],
  controllers: [ScholarshipCriteriaController],
  exports: [ScholarshipCriteriaService],
})
export class ScholarshipCriteriaModule {}
