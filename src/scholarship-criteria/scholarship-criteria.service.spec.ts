import { Test, TestingModule } from '@nestjs/testing';
import { ScholarshipCriteriaService } from './scholarship-criteria.service';

describe('ScholarshipCriteriaService', () => {
  let service: ScholarshipCriteriaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScholarshipCriteriaService],
    }).compile();

    service = module.get<ScholarshipCriteriaService>(ScholarshipCriteriaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
