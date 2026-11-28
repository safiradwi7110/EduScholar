
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

// Jenis role pengguna EduScholar
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT',
  VERIFIER = 'VERIFIER',
  SELECTOR = 'SELECTOR',
}

@Entity('users')
export class User {
  // ID otomatis menggunakan UUID
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Nama pengguna
  @Column({ type: 'varchar', length: 150 })
  name: string;

  // Email harus unik
  @Column({ type: 'varchar', length: 150, unique: true })
  email: string;

  // Menyimpan password yang sudah di-hash
@Column({
  type: 'varchar',
  length: 255,
  select: false,
})
password: string;

  // Hak akses pengguna
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.STUDENT,
  })
  role: UserRole;

  // Status aktif pengguna
  @Column({ name: 'is_active', default: true })
  isActive: boolean;

  // Waktu pembuatan akun
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Waktu perubahan akun
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
