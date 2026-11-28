
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { AssessmentScore } from './assessment-score.entity';
import { Assessment } from '../assessments/assessment.entity';
import { ScholarshipCriteria } from '../scholarship-criteria/scholarship-criteria.entity';

@Injectable()
export class AssessmentScoresService {
  constructor(
    @InjectRepository(AssessmentScore)
    private readonly scoreRepository: Repository<AssessmentScore>,

    @InjectRepository(Assessment)
    private readonly assessmentRepository: Repository<Assessment>,

    @InjectRepository(ScholarshipCriteria)
    private readonly criteriaRepository: Repository<ScholarshipCriteria>,
  ) {}

  async create(dto: {
    assessmentId: string;
    criteriaId: string;
    score: number;
    notes?: string;
  }) {
    const assessment = await this.assessmentRepository.findOne({
      where: { id: dto.assessmentId },
    });

    if (!assessment) {
      throw new NotFoundException('Data penilaian tidak ditemukan');
    }

    const criteria = await this.criteriaRepository.findOne({
      where: { id: dto.criteriaId },
      relations: { scholarship: true },
    });

    if (!criteria) {
      throw new NotFoundException('Kriteria beasiswa tidak ditemukan');
    }

    const existingScore = await this.scoreRepository.findOne({
      where: {
        assessment: { id: dto.assessmentId },
        criteria: { id: dto.criteriaId },
      },
    });

    if (existingScore) {
      throw new ConflictException(
        'Nilai untuk kriteria ini sudah tersedia pada assessment tersebut',
      );
    }

    const score = this.scoreRepository.create({
      assessment,
      criteria,
      score: dto.score,
      notes: dto.notes,
    });

    return await this.scoreRepository.save(score);
  }

  async findAll() {
    return await this.scoreRepository.find({
      relations: {
        assessment: true,
        criteria: true,
      },
    });
  }

  async findOne(id: string) {
    const score = await this.scoreRepository.findOne({
      where: { id },
      relations: {
        assessment: true,
        criteria: true,
      },
    });

    if (!score) {
      throw new NotFoundException('Data nilai tidak ditemukan');
    }

    return score;
  }

  async update(
    id: string,
    dto: {
      score?: number;
      notes?: string;
    },
  ) {
    const score = await this.findOne(id);

    if (dto.score !== undefined) {
      score.score = dto.score;
    }

    if (dto.notes !== undefined) {
      score.notes = dto.notes;
    }

    return await this.scoreRepository.save(score);
  }

  async remove(id: string) {
    const score = await this.findOne(id);

    await this.scoreRepository.remove(score);

    return {
      message: 'Nilai assessment berhasil dihapus',
    };
  }
}
