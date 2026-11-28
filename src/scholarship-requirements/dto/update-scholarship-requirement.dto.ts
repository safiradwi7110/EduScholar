
import { PartialType } from '@nestjs/mapped-types';
import { CreateScholarshipRequirementDto } from './create-scholarship-requirement.dto';

export class UpdateScholarshipRequirementDto extends PartialType(
  CreateScholarshipRequirementDto,
) {}
