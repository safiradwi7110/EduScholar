import { Test, TestingModule } from '@nestjs/testing';
import { ScholarshipProvidersController } from './scholarship-providers.controller';

describe('ScholarshipProvidersController', () => {
  let controller: ScholarshipProvidersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ScholarshipProvidersController],
    }).compile();

    controller = module.get<ScholarshipProvidersController>(ScholarshipProvidersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
