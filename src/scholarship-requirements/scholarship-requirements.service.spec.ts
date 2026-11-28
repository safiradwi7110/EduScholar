import { Test, TestingModule } from '@nestjs/testing';
import { ScholarshipRequirementsService } from './scholarship-requirements.service';

describe('ScholarshipRequirementsService', () => {
  let service: ScholarshipRequirementsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScholarshipRequirementsService],
    }).compile();

    service = module.get<ScholarshipRequirementsService>(ScholarshipRequirementsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
