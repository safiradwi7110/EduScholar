
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { Application } from '../applications/applicaton.entity';
import { ScholarshipRequirement } from '../scholarship-requirements/scholarship-requirements.entity';


@Entity('application_documents')
@Unique(['application', 'requirement'])
export class ApplicationDocument {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Application, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'application_id' })
  application: Application;

  @ManyToOne(() => ScholarshipRequirement, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'requirement_id' })
  requirement: ScholarshipRequirement;

  @Column({
    name: 'document_name',
    type: 'varchar',
    length: 150,
  })
  documentName: string;

  @Column({
    name: 'file_path',
    type: 'text',
  })
  filePath: string;

  @CreateDateColumn({ name: 'uploaded_at' })
  uploadedAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
