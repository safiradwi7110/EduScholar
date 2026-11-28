
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';

import { Assessment } from '../assessments/assessment.entity';
import { ScholarshipCriteria } from '../scholarship-criteria/scholarship-criteria.entity';

@Entity('assessment_scores')
@Unique(['assessment', 'criteria'])
export class AssessmentScore {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Assessment, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'assessment_id' })
  assessment: Assessment;

  @ManyToOne(() => ScholarshipCriteria, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'criteria_id' })
  criteria: ScholarshipCriteria;

  @Column({
    type: 'numeric',
    precision: 5,
    scale: 2,
  })
  score: number;

  @Column({
    type: 'text',
    nullable: true,
  })
  notes: string;
}
