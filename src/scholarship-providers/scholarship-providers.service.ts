import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ScholarshipProvider } from './scholarship-provider.entity';

@Injectable()
export class ScholarshipProvidersService {
  constructor(
    @InjectRepository(ScholarshipProvider)
    private readonly providerRepository: Repository<ScholarshipProvider>,
  ) {}

  async create(data: Partial<ScholarshipProvider>) {
    const provider = this.providerRepository.create(data);
    return await this.providerRepository.save(provider);
  }

  async findAll() {
    return await this.providerRepository.find();
  }

  async findOne(id: string) {
    const provider = await this.providerRepository.findOneBy({ id });

    if (!provider) {
      throw new NotFoundException('Scholarship provider tidak ditemukan');
    }

    return provider;
  }

  async update(id: string, data: Partial<ScholarshipProvider>) {
    const provider = await this.findOne(id);

    this.providerRepository.merge(provider, data);

    return await this.providerRepository.save(provider);
  }

  async remove(id: string) {
    const provider = await this.findOne(id);

    await this.providerRepository.remove(provider);

    return {
      message: 'Scholarship provider berhasil dihapus',
    };
  }
}