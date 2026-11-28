
import { PartialType } from '@nestjs/mapped-types';
import { CreateScholarshipCriteriaDto } from './create-scholarship-criteria.dto';

export class UpdateScholarshipCriteriaDto extends PartialType(
  CreateScholarshipCriteriaDto,
) {}
