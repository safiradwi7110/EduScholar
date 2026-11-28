
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Scholarship } from '../scholarships/scholarships.entity';

@Entity('scholarship_criteria')
export class ScholarshipCriteria {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Scholarship, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'scholarship_id' })
  scholarship: Scholarship;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'numeric',
    precision: 5,
    scale: 2,
  })
  weight: number;

  @Column({
    name: 'max_score',
    type: 'numeric',
    precision: 5,
    scale: 2,
    default: 100,
  })
  maxScore: number;

  @Column({
    name: 'is_required',
    type: 'boolean',
    default: true,
  })
  isRequired: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
