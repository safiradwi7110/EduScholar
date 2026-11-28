
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ApplicationDocument } from './application-document.entity';


import { CreateApplicationDocumentDto } from './dto/create-application-document.dto';
import { UpdateApplicationDocumentDto } from './dto/update-application-document.dto';
import { Application } from '../applications/applicaton.entity';
import { ScholarshipRequirement } from '../scholarship-requirements/scholarship-requirements.entity';

@Injectable()
export class ApplicationDocumentsService {
  constructor(
    @InjectRepository(ApplicationDocument)
    private readonly documentRepository: Repository<ApplicationDocument>,

    @InjectRepository(Application)
    private readonly applicationRepository: Repository<Application>,

    @InjectRepository(ScholarshipRequirement)
    private readonly requirementRepository: Repository<ScholarshipRequirement>,
  ) {}

  async create(dto: CreateApplicationDocumentDto) {
    const application = await this.applicationRepository.findOne({
      where: { id: dto.applicationId },
      relations: {
        scholarship: true,
      },
    });

    if (!application) {
      throw new NotFoundException(
        'Pendaftaran beasiswa tidak ditemukan',
      );
    }

    const requirement = await this.requirementRepository.findOne({
      where: { id: dto.requirementId },
      relations: {
        scholarship: true,
      },
    });

    if (!requirement) {
      throw new NotFoundException(
        'Persyaratan beasiswa tidak ditemukan',
      );
    }

    if (application.scholarship.id !== requirement.scholarship.id) {
      throw new ConflictException(
        'Persyaratan tidak sesuai dengan beasiswa yang dipilih',
      );
    }

    const document = this.documentRepository.create({
      application,
      requirement,
      documentName: dto.documentName,
      filePath: dto.filePath,
    });

    return await this.documentRepository.save(document);
  }

  async findAll() {
    return await this.documentRepository.find({
      relations: {
        application: true,
        requirement: true,
      },
    });
  }

  async findOne(id: string) {
    const document = await this.documentRepository.findOne({
      where: { id },
      relations: {
        application: true,
        requirement: true,
      },
    });

    if (!document) {
      throw new NotFoundException('Dokumen tidak ditemukan');
    }

    return document;
  }

  async update(id: string, dto: UpdateApplicationDocumentDto) {
    const document = await this.findOne(id);

    Object.assign(document, {
      documentName: dto.documentName ?? document.documentName,
      filePath: dto.filePath ?? document.filePath,
    });

    return await this.documentRepository.save(document);
  }

  async remove(id: string) {
    const document = await this.findOne(id);

    await this.documentRepository.remove(document);

    return {
      message: 'Dokumen pendaftaran berhasil dihapus',
    };
  }
}
