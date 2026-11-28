
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';

import { ApplicationDocument } from '../application-documents/application-document.entity';
import { User } from '../users/user.entity';

export enum VerificationStatus {
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  REVISION_REQUIRED = 'REVISION_REQUIRED',
}

@Entity('verifications')
export class Verification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ApplicationDocument, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'application_document_id' })
  applicationDocument: ApplicationDocument;

  @ManyToOne(() => User, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'verifier_id' })
  verifier: User;

  @Column({
    type: 'enum',
    enum: VerificationStatus,
  })
  status: VerificationStatus;

  @Column({
    type: 'text',
    nullable: true,
  })
  notes: string;

  @CreateDateColumn({ name: 'verified_at' })
  verifiedAt: Date;
}
