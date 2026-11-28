
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ScholarshipCriteria } from './scholarship-criteria.entity';
import { Scholarship } from '../scholarships/scholarships.entity';

import { CreateScholarshipCriteriaDto } from './dto/create-scholarship-criteria.dto';
import { UpdateScholarshipCriteriaDto } from './dto/update-scholarship-criteria.dto';

@Injectable()
export class ScholarshipCriteriaService {
  constructor(
    @InjectRepository(ScholarshipCriteria)
    private readonly criteriaRepository: Repository<ScholarshipCriteria>,

    @InjectRepository(Scholarship)
    private readonly scholarshipRepository: Repository<Scholarship>,
  ) {}

  // CREATE
  async create(dto: CreateScholarshipCriteriaDto) {
    const scholarship = await this.scholarshipRepository.findOneBy({
      id: dto.scholarshipId,
    });

    if (!scholarship) {
      throw new NotFoundException('Beasiswa tidak ditemukan');
    }

    const criteria = this.criteriaRepository.create({
      name: dto.name,
      description: dto.description,
      weight: dto.weight,
      maxScore: dto.maxScore ?? 100,
      isRequired: dto.isRequired ?? true,
      scholarship,
    });

    return await this.criteriaRepository.save(criteria);
  }

  // READ ALL
  async findAll() {
    return await this.criteriaRepository.find({
      relations: {
        scholarship: true,
      },
    });
  }

  // READ BY ID
  async findOne(id: string) {
    const criteria = await this.criteriaRepository.findOne({
      where: { id },
      relations: {
        scholarship: true,
      },
    });

    if (!criteria) {
      throw new NotFoundException('Kriteria tidak ditemukan');
    }

    return criteria;
  }

  // UPDATE
  async update(id: string, dto: UpdateScholarshipCriteriaDto) {
    const criteria = await this.findOne(id);

    if (dto.scholarshipId) {
      const scholarship = await this.scholarshipRepository.findOneBy({
        id: dto.scholarshipId,
      });

      if (!scholarship) {
        throw new NotFoundException('Beasiswa tidak ditemukan');
      }

      criteria.scholarship = scholarship;
    }

    const { scholarshipId, ...data } = dto;

    Object.assign(criteria, data);

    return await this.criteriaRepository.save(criteria);
  }

  // DELETE
  async remove(id: string) {
    const criteria = await this.findOne(id);

    await this.criteriaRepository.remove(criteria);

    return {
      message: 'Kriteria beasiswa berhasil dihapus',
    };
  }
}
