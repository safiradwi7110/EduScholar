
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ProviderType {
  SCHOOL = 'SCHOOL',
  EXTERNAL_INSTITUTION = 'EXTERNAL_INSTITUTION',
}

@Entity('scholarship_providers')
export class ScholarshipProvider {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({
    name: 'provider_type',
    type: 'enum',
    enum: ProviderType,
  })
  providerType: ProviderType;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    name: 'contact_email',
    type: 'varchar',
    length: 150,
    nullable: true,
  })
  contactEmail: string;

  @Column({
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  phone: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

