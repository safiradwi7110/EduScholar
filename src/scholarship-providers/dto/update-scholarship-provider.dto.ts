import { PartialType } from '@nestjs/mapped-types';
import { CreateScholarshipProviderDto } from './create-scholarship-provider.dto';

export class UpdateScholarshipProviderDto extends PartialType(
  CreateScholarshipProviderDto,
) {}