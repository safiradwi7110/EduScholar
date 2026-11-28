
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Scholarship } from './scholarships.entity';
import { ScholarshipProvider } from '../scholarship-providers/scholarship-provider.entity';
import { User } from '../users/user.entity';

import { CreateScholarshipDto } from './dto/create-scholarship.dto';
import { UpdateScholarshipDto } from './dto/update-scholarship.dto';

@Injectable()
export class ScholarshipsService {
  constructor(
    @InjectRepository(Scholarship)
    private readonly scholarshipRepository: Repository<Scholarship>,

    @InjectRepository(ScholarshipProvider)
    private readonly providerRepository: Repository<ScholarshipProvider>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // CREATE
  async create(dto: CreateScholarshipDto) {
    const provider = await this.providerRepository.findOneBy({
      id: dto.providerId,
    });

    if (!provider) {
      throw new NotFoundException('Provider tidak ditemukan');
    }

    const user = await this.userRepository.findOneBy({
      id: dto.createdById,
    });

    if (!user) {
      throw new NotFoundException('User pembuat tidak ditemukan');
    }

    const scholarship = this.scholarshipRepository.create({
      title: dto.title,
      description: dto.description,
      quota: dto.quota,
      amount: dto.amount,
      startDate: new Date(dto.startDate),
      endDate: new Date(dto.endDate),
      status: dto.status,
      provider,
      createdBy: user,
    });

    return await this.scholarshipRepository.save(scholarship);
  }

  // READ ALL
  async findAll() {
    return await this.scholarshipRepository.find({
      relations: {
        provider: true,
        createdBy: true,
      },
    });
  }

  // READ BY ID
  async findOne(id: string) {
    const scholarship = await this.scholarshipRepository.findOne({
      where: { id },
      relations: {
        provider: true,
        createdBy: true,
      },
    });

    if (!scholarship) {
      throw new NotFoundException(
        'Scholarship tidak ditemukan',
      );
    }

    return scholarship;
  }

  // UPDATE
  async update(id: string, dto: UpdateScholarshipDto) {
    const scholarship = await this.findOne(id);

    if (dto.providerId) {
      const provider = await this.providerRepository.findOneBy({
        id: dto.providerId,
      });

      if (!provider) {
        throw new NotFoundException('Provider tidak ditemukan');
      }

      scholarship.provider = provider;
    }

    if (dto.createdById) {
      const user = await this.userRepository.findOneBy({
        id: dto.createdById,
      });

      if (!user) {
        throw new NotFoundException(
          'User pembuat tidak ditemukan',
        );
      }

      scholarship.createdBy = user;
    }

    if (dto.startDate) {
      scholarship.startDate = new Date(dto.startDate);
    }

    if (dto.endDate) {
      scholarship.endDate = new Date(dto.endDate);
    }

    const {
      providerId,
      createdById,
      startDate,
      endDate,
      ...data
    } = dto;

    Object.assign(scholarship, data);

    return await this.scholarshipRepository.save(scholarship);
  }

  // DELETE
  async remove(id: string) {
    const scholarship = await this.findOne(id);

    await this.scholarshipRepository.remove(scholarship);

    return {
      message: 'Scholarship berhasil dihapus',
    };
  }
}
