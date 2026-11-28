
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  Verification,
  VerificationStatus,
} from './verification.entity';

import { ApplicationDocument } from '../application-documents/application-document.entity';
import { User, UserRole } from '../users/user.entity';

@Injectable()
export class VerificationsService {
  constructor(
    @InjectRepository(Verification)
    private readonly verificationRepository: Repository<Verification>,

    @InjectRepository(ApplicationDocument)
    private readonly documentRepository: Repository<ApplicationDocument>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: {
    applicationDocumentId: string;
    verifierId: string;
    status: VerificationStatus;
    notes?: string;
  }) {
    const document = await this.documentRepository.findOne({
      where: { id: dto.applicationDocumentId },
    });

    if (!document) {
      throw new NotFoundException('Dokumen pendaftaran tidak ditemukan');
    }

    const verifier = await this.userRepository.findOne({
      where: { id: dto.verifierId },
    });

    if (!verifier) {
      throw new NotFoundException('Verifier tidak ditemukan');
    }

    if (verifier.role !== UserRole.VERIFIER) {
      throw new ForbiddenException(
        'User tidak memiliki hak akses sebagai verifier',
      );
    }

    const verification = this.verificationRepository.create({
      applicationDocument: document,
      verifier,
      status: dto.status,
      notes: dto.notes,
    });

    return await this.verificationRepository.save(verification);
  }

  async findAll() {
    return await this.verificationRepository.find({
      relations: {
        applicationDocument: true,
        verifier: true,
      },
    });
  }

  async findOne(id: string) {
    const verification = await this.verificationRepository.findOne({
      where: { id },
      relations: {
        applicationDocument: true,
        verifier: true,
      },
    });

    if (!verification) {
      throw new NotFoundException('Data verifikasi tidak ditemukan');
    }

    return verification;
  }

  async update(
    id: string,
    dto: {
      status?: VerificationStatus;
      notes?: string;
    },
  ) {
    const verification = await this.findOne(id);

    if (dto.status !== undefined) {
      verification.status = dto.status;
    }

    if (dto.notes !== undefined) {
      verification.notes = dto.notes;
    }

    return await this.verificationRepository.save(verification);
  }

  async remove(id: string) {
    const verification = await this.findOne(id);

    await this.verificationRepository.remove(verification);

    return {
      message: 'Data verifikasi berhasil dihapus',
    };
  }
}
