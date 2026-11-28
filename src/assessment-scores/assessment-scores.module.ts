
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AssessmentScore } from './assessment-score.entity';
import { AssessmentScoresService } from './assessment-scores.service';
import { AssessmentScoresController } from './assessment-scores.controller';

import { Assessment } from '../assessments/assessment.entity';
import { ScholarshipCriteria } from '../scholarship-criteria/scholarship-criteria.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AssessmentScore,
      Assessment,
      ScholarshipCriteria,
    ]),
  ],
  controllers: [AssessmentScoresController],
  providers: [AssessmentScoresService],
  exports: [AssessmentScoresService],
})
export class AssessmentScoresModule {}
