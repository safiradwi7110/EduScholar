
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ScholarshipRecipient } from './scholarship-recipient.entity';
import { Application } from '../applications/applicaton.entity';

@Injectable()
export class ScholarshipRecipientsService {
  constructor(
    @InjectRepository(ScholarshipRecipient)
    private readonly recipientRepository: Repository<ScholarshipRecipient>,

    @InjectRepository(Application)
    private readonly applicationRepository: Repository<Application>,
  ) {}

  async create(dto: {
    applicationId: string;
    recipientCode: string;
  }) {
    const application = await this.applicationRepository.findOne({
      where: { id: dto.applicationId },
    });

    if (!application) {
      throw new NotFoundException(
        'Data pendaftaran beasiswa tidak ditemukan',
      );
    }

    const existingRecipient = await this.recipientRepository.findOne({
      where: {
        application: { id: dto.applicationId },
      },
    });

    if (existingRecipient) {
      throw new ConflictException(
        'Pendaftaran ini sudah terdaftar sebagai penerima beasiswa',
      );
    }

    const existingCode = await this.recipientRepository.findOne({
      where: { recipientCode: dto.recipientCode },
    });

    if (existingCode) {
      throw new ConflictException(
        'Kode penerima beasiswa sudah digunakan',
      );
    }

    const recipient = this.recipientRepository.create({
      application,
      recipientCode: dto.recipientCode,
    });

    return await this.recipientRepository.save(recipient);
  }

  async findAll() {
    return await this.recipientRepository.find({
      relations: {
        application: true,
      },
    });
  }

  async findOne(id: string) {
    const recipient = await this.recipientRepository.findOne({
      where: { id },
      relations: {
        application: true,
      },
    });

    if (!recipient) {
      throw new NotFoundException(
        'Data penerima beasiswa tidak ditemukan',
      );
    }

    return recipient;
  }

  async update(
    id: string,
    dto: {
      recipientCode?: string;
    },
  ) {
    const recipient = await this.findOne(id);

    if (dto.recipientCode !== undefined) {
      const existingCode = await this.recipientRepository.findOne({
        where: { recipientCode: dto.recipientCode },
      });

      if (existingCode && existingCode.id !== id) {
        throw new ConflictException(
          'Kode penerima beasiswa sudah digunakan',
        );
      }

      recipient.recipientCode = dto.recipientCode;
    }

    return await this.recipientRepository.save(recipient);
  }

  async remove(id: string) {
    const recipient = await this.findOne(id);

    await this.recipientRepository.remove(recipient);

    return {
      message: 'Data penerima beasiswa berhasil dihapus',
    };
  }
}
