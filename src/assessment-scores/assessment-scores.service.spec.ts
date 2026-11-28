import { Test, TestingModule } from '@nestjs/testing';
import { AssessmentScoresService } from './assessment-scores.service';

describe('AssessmentScoresService', () => {
  let service: AssessmentScoresService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AssessmentScoresService],
    }).compile();

    service = module.get<AssessmentScoresService>(AssessmentScoresService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
