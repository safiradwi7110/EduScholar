
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Disbursement } from './disbursement.entity';
import { ScholarshipRecipient } from '../scholarship-recipients/scholarship-recipient.entity';

@Injectable()
export class DisbursementsService {
  constructor(
    @InjectRepository(Disbursement)
    private readonly disbursementRepository: Repository<Disbursement>,

    @InjectRepository(ScholarshipRecipient)
    private readonly recipientRepository: Repository<ScholarshipRecipient>,
  ) {}

  async create(dto: {
    recipientId: string;
    amount: number;
    disbursementDate: string;
    status?: any;
    referenceNumber?: string;
    notes?: string;
  }) {
    const recipient = await this.recipientRepository.findOne({
      where: { id: dto.recipientId },
    });

    if (!recipient) {
      throw new NotFoundException(
        'Data penerima beasiswa tidak ditemukan',
      );
    }

    const disbursement = this.disbursementRepository.create({
      recipient,
      amount: dto.amount,
      disbursementDate: new Date(dto.disbursementDate),
      status: dto.status,
      referenceNumber: dto.referenceNumber,
      notes: dto.notes,
    });

    return await this.disbursementRepository.save(disbursement);
  }

  async findAll() {
    return await this.disbursementRepository.find({
      relations: {
        recipient: true,
      },
    });
  }

  async findOne(id: string) {
    const disbursement = await this.disbursementRepository.findOne({
      where: { id },
      relations: {
        recipient: true,
      },
    });

    if (!disbursement) {
      throw new NotFoundException(
        'Data pencairan beasiswa tidak ditemukan',
      );
    }

    return disbursement;
  }

  async update(
    id: string,
    dto: {
      amount?: number;
      disbursementDate?: string;
      status?: any;
      referenceNumber?: string;
      notes?: string;
    },
  ) {
    const disbursement = await this.findOne(id);

    if (dto.amount !== undefined) {
      disbursement.amount = dto.amount;
    }

    if (dto.disbursementDate !== undefined) {
      disbursement.disbursementDate = new Date(dto.disbursementDate);
    }

    if (dto.status !== undefined) {
      disbursement.status = dto.status;
    }

    if (dto.referenceNumber !== undefined) {
      disbursement.referenceNumber = dto.referenceNumber;
    }

    if (dto.notes !== undefined) {
      disbursement.notes = dto.notes;
    }

    return await this.disbursementRepository.save(disbursement);
  }

  async remove(id: string) {
    const disbursement = await this.findOne(id);

    await this.disbursementRepository.remove(disbursement);

    return {
      message: 'Data pencairan beasiswa berhasil dihapus',
    };
  }
}
