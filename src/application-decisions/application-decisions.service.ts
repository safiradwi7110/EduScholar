
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ApplicationDecision } from './application-decision.entity';
import { Application } from '../applications/applicaton.entity';
import { User } from '../users/user.entity';

@Injectable()
export class ApplicationDecisionsService {
  constructor(
    @InjectRepository(ApplicationDecision)
    private readonly decisionRepository: Repository<ApplicationDecision>,

    @InjectRepository(Application)
    private readonly applicationRepository: Repository<Application>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: {
    applicationId: string;
    adminId: string;
    status: any;
    reason?: string;
  }) {
    const application = await this.applicationRepository.findOne({
      where: { id: dto.applicationId },
    });

    if (!application) {
      throw new NotFoundException('Data pendaftaran tidak ditemukan');
    }

    const admin = await this.userRepository.findOne({
      where: { id: dto.adminId },
    });

    if (!admin) {
      throw new NotFoundException('Data admin tidak ditemukan');
    }

    const decision = this.decisionRepository.create({
      application,
      admin,
      status: dto.status,
      reason: dto.reason,
    });

    return await this.decisionRepository.save(decision);
  }

  async findAll() {
    return await this.decisionRepository.find({
      relations: {
        application: true,
        admin: true,
      },
    });
  }

  async findOne(id: string) {
    const decision = await this.decisionRepository.findOne({
      where: { id },
      relations: {
        application: true,
        admin: true,
      },
    });

    if (!decision) {
      throw new NotFoundException(
        'Data keputusan beasiswa tidak ditemukan',
      );
    }

    return decision;
  }

  async update(
    id: string,
    dto: {
      status?: any;
      reason?: string;
    },
  ) {
    const decision = await this.findOne(id);

    if (dto.status !== undefined) {
      decision.status = dto.status;
    }

    if (dto.reason !== undefined) {
      decision.reason = dto.reason;
    }

    return await this.decisionRepository.save(decision);
  }

  async remove(id: string) {
    const decision = await this.findOne(id);

    await this.decisionRepository.remove(decision);

    return {
      message: 'Keputusan beasiswa berhasil dihapus',
    };
  }
}
