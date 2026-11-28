
import {
  IsOptional,
  IsNumber,
  Min,
  Max,
  IsEnum,
  IsString,
} from 'class-validator';

import { AssessmentStatus } from '../assessment.entity';

export class UpdateAssessmentDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  totalScore?: number;

  @IsOptional()
  @IsEnum(AssessmentStatus)
  status?: AssessmentStatus;

  @IsOptional()
  @IsString()
  recommendation?: string;
}
