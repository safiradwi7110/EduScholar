
import {
    Injectable,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Scholarship } from '../scholarships/scholarships.entity';
import { User, UserRole } from '../users/user.entity';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { Application } from './applicaton.entity';

@Injectable()
export class ApplicationsService {
    constructor(
        @InjectRepository(Application)
        private readonly applicationRepository: Repository<Application>,

        @InjectRepository(Scholarship)
        private readonly scholarshipRepository: Repository<Scholarship>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    // CREATE
    async create(dto: CreateApplicationDto) {
        const scholarship = await this.scholarshipRepository.findOneBy({
            id: dto.scholarshipId,
        });

        if (!scholarship) {
            throw new NotFoundException('Beasiswa tidak ditemukan');
        }

        const now = new Date();

        if (
            scholarship.status !== 'PUBLISHED' ||
            now < new Date(scholarship.startDate) ||
            now > new Date(scholarship.endDate)
        ) {
            throw new BadRequestException(
                'Beasiswa belum dibuka atau sudah ditutup',
            );
    }

    const student = await this.userRepository.findOneBy({
        id: dto.studentId,
    });

    if(!student) {
        throw new NotFoundException('Siswa tidak ditemukan');
    }

    if(student.role !== UserRole.STUDENT) {
    throw new BadRequestException(
        'Hanya siswa yang dapat mendaftar beasiswa',
    );
}

const application = this.applicationRepository.create({
    scholarship,
    student,
    motivation: dto.motivation,
});

return await this.applicationRepository.save(application);
  }

  // READ ALL
  async findAll() {
    return await this.applicationRepository.find({
        relations: {
            scholarship: true,
            student: true,
        },
    });
}

  // READ BY ID
  async findOne(id: string) {
    const application = await this.applicationRepository.findOne({
        where: { id },
        relations: {
            scholarship: true,
            student: true,
        },
    });

    if (!application) {
        throw new NotFoundException('Pendaftaran beasiswa tidak ditemukan');
    }

    return application;
}

  // UPDATE
  async update(id: string, dto: UpdateApplicationDto) {
    const application = await this.findOne(id);

    if (dto.scholarshipId) {
        const scholarship = await this.scholarshipRepository.findOneBy({
            id: dto.scholarshipId,
        });

        if (!scholarship) {
            throw new NotFoundException('Beasiswa tidak ditemukan');
        }

        application.scholarship = scholarship;
    }

    if (dto.studentId) {
        const student = await this.userRepository.findOneBy({
            id: dto.studentId,
        });

        if (!student) {
            throw new NotFoundException('Siswa tidak ditemukan');
        }

        application.student = student;
    }

    const { scholarshipId, studentId, ...data } = dto;

    Object.assign(application, data);

    return await this.applicationRepository.save(application);
}

  // DELETE
  async remove(id: string) {
    const application = await this.findOne(id);

    await this.applicationRepository.remove(application);

    return {
        message: 'Pendaftaran beasiswa berhasil dihapus',
    };
}
}
