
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

@Entity('scholarship_requirements')
export class ScholarshipRequirement {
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
    name: 'is_required',
    type: 'boolean',
    default: true,
  })
  isRequired: boolean;

  @Column({
    name: 'accepted_mime_types',
    type: 'text',
    array: true,
    nullable: true,
  })
  acceptedMimeTypes: string[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
    scholarshipId: string;
  
}
