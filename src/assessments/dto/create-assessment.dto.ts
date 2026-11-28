
import {
  IsUUID,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';

import { AssessmentStatus } from '../assessment.entity';

export class CreateAssessmentDto {
  @IsUUID()
  applicationId: string;

  @IsUUID()
  selectorId: string;

  @IsOptional()
  @IsEnum(AssessmentStatus)
  status?: AssessmentStatus;

  @IsOptional()
  @IsString()
  recommendation?: string;
}
