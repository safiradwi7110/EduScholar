import { Test, TestingModule } from '@nestjs/testing';
import { AssessmentScoresController } from './assessment-scores.controller';

describe('AssessmentScoresController', () => {
  let controller: AssessmentScoresController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssessmentScoresController],
    }).compile();

    controller = module.get<AssessmentScoresController>(AssessmentScoresController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
