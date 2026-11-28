import { Test, TestingModule } from '@nestjs/testing';
import { ScholarshipCriteriaController } from './scholarship-criteria.controller';

describe('ScholarshipCriteriaController', () => {
  let controller: ScholarshipCriteriaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScholarshipCriteriaController],
    }).compile();

    controller = module.get<ScholarshipCriteriaController>(ScholarshipCriteriaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
