import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

import { Application } from '../applications/applicaton.entity';

@Entity('scholarship_recipients')
export class ScholarshipRecipient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Application, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'application_id' })
  application: Application;

  @Column({ name: 'recipient_code', type: 'varchar', length: 50, unique: true })
  recipientCode: string;

  @CreateDateColumn({ name: 'accepted_at' })
  acceptedAt: Date;
}