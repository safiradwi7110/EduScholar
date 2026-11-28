import { Test, TestingModule } from '@nestjs/testing';
import { ScholarshipProvidersService } from './scholarship-providers.service';

describe('ScholarshipProvidersService', () => {
  let service: ScholarshipProvidersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScholarshipProvidersService],
    }).compile();

    service = module.get<ScholarshipProvidersService>(ScholarshipProvidersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
