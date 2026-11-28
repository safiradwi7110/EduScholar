import { Test, TestingModule } from '@nestjs/testing';
import { ScholarshipRequirementsController } from './scholarship-requirements.controller';

describe('ScholarshipRequirementsController', () => {
  let controller: ScholarshipRequirementsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScholarshipRequirementsController],
    }).compile();

    controller = module.get<ScholarshipRequirementsController>(ScholarshipRequirementsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
