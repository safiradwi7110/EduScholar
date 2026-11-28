
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

import { User } from '../users/user.entity';
import { Application } from '../applications/applicaton.entity';

export enum DecisionStatus {
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

@Entity('application_decisions')
export class ApplicationDecision {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Application, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'application_id' })
  application: Application;

  @ManyToOne(() => User, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'admin_id' })
  admin: User;

  @Column({
    type: 'enum',
    enum: DecisionStatus,
  })
  status: DecisionStatus;

  @Column({
    type: 'text',
    nullable: true,
  })
  reason: string;

  @CreateDateColumn({ name: 'decided_at' })
  decidedAt: Date;
}
