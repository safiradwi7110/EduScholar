
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


import { Scholarship } from '../scholarships/scholarships.entity';

import { CreateScholarshipRequirementDto } from './dto/create-scholarship-requirement.dto';
import { UpdateScholarshipRequirementDto } from './dto/update-scholarship-requirement.dto';
import { ScholarshipRequirement } from './scholarship-requirements.entity';

@Injectable()
export class ScholarshipRequirementsService {
  constructor(
    @InjectRepository(ScholarshipRequirement)
    private readonly requirementRepository: Repository<ScholarshipRequirement>,

    @InjectRepository(Scholarship)
    private readonly scholarshipRepository: Repository<Scholarship>,
  ) {}

  // CREATE
  async create(dto: CreateScholarshipRequirementDto) {
    const scholarship = await this.scholarshipRepository.findOneBy({
      id: dto.scholarshipId,
    });

    if (!scholarship) {
      throw new NotFoundException('Beasiswa tidak ditemukan');
    }

    const requirement = this.requirementRepository.create({
      name: dto.name,
      description: dto.description,
      isRequired: dto.isRequired ?? true,
      acceptedMimeTypes: dto.acceptedMimeTypes,
      scholarship,
    });

    return await this.requirementRepository.save(requirement);
  }

  // READ ALL
  async findAll() {
    return await this.requirementRepository.find({
      relations: {
        scholarship: true,
      },
    });
  }

  // READ BY ID
  async findOne(id: string) {
    const requirement = await this.requirementRepository.findOne({
      where: { id },
      relations: {
        scholarship: true,
      },
    });

    if (!requirement) {
      throw new NotFoundException('Persyaratan beasiswa tidak ditemukan');
    }

    return requirement;
  }

  // UPDATE
  async update(id: string, dto: UpdateScholarshipRequirementDto) {
    const requirement = await this.findOne(id);

    if (dto.scholarshipId) {
      const scholarship = await this.scholarshipRepository.findOneBy({
        id: dto.scholarshipId,
      });

      if (!scholarship) {
        throw new NotFoundException('Beasiswa tidak ditemukan');
      }

      requirement.scholarship = scholarship;
    }

    const { scholarshipId, ...data } = dto;

    Object.assign(requirement, data);

    return await this.requirementRepository.save(requirement);
  }

  // DELETE
  async remove(id: string) {
    const requirement = await this.findOne(id);

    await this.requirementRepository.remove(requirement);

    return {
      message: 'Persyaratan beasiswa berhasil dihapus',
    };
  }
}
