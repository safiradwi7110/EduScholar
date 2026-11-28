
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  Assessment,
  AssessmentStatus,
} from './assessment.entity';

import { Application } from '../applications/applicaton.entity';
import { User, UserRole } from '../users/user.entity';

@Injectable()
export class AssessmentsService {
  constructor(
    @InjectRepository(Assessment)
    private readonly assessmentRepository: Repository<Assessment>,

    @InjectRepository(Application)
    private readonly applicationRepository: Repository<Application>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: {
    applicationId: string;
    selectorId: string;
    status?: AssessmentStatus;
    recommendation?: string;
  }) {
    const application = await this.applicationRepository.findOne({
      where: { id: dto.applicationId },
    });

    if (!application) {
      throw new NotFoundException('Pendaftaran beasiswa tidak ditemukan');
    }

    const selector = await this.userRepository.findOne({
      where: { id: dto.selectorId },
    });

    if (!selector) {
      throw new NotFoundException('Selector tidak ditemukan');
    }

    if (selector.role !== UserRole.SELECTOR) {
      throw new ForbiddenException(
        'User tidak memiliki hak akses sebagai selector',
      );
    }

    const assessment = this.assessmentRepository.create({
      application,
      selector,
      status: dto.status ?? AssessmentStatus.DRAFT,
      recommendation: dto.recommendation,
    });

    return await this.assessmentRepository.save(assessment);
  }

  async findAll() {
    return await this.assessmentRepository.find({
      relations: {
        application: true,
        selector: true,
      },
    });
  }

  async findOne(id: string) {
    const assessment = await this.assessmentRepository.findOne({
      where: { id },
      relations: {
        application: true,
        selector: true,
      },
    });

    if (!assessment) {
      throw new NotFoundException('Data penilaian tidak ditemukan');
    }

    return assessment;
  }

  async update(
    id: string,
    dto: {
      totalScore?: number;
      status?: AssessmentStatus;
      recommendation?: string;
    },
  ) {
    const assessment = await this.findOne(id);

    if (dto.totalScore !== undefined) {
      assessment.totalScore = dto.totalScore;
    }

    if (dto.status !== undefined) {
      assessment.status = dto.status;
    }

    if (dto.recommendation !== undefined) {
      assessment.recommendation = dto.recommendation;
    }

    return await this.assessmentRepository.save(assessment);
  }

  async remove(id: string) {
    const assessment = await this.findOne(id);

    await this.assessmentRepository.remove(assessment);

    return {
      message: 'Data penilaian berhasil dihapus',
    };
  }
}
