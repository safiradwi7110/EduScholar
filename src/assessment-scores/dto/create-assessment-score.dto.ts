
import {
  IsUUID,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Max,
} from 'class-validator';

export class CreateAssessmentScoreDto {
  @IsUUID()
  assessmentId: string;

  @IsUUID()
  criteriaId: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  score: number;

  @IsOptional()
  @IsString()
  notes?: string;
}
