
import {
  IsEnum,
  IsString,
  IsOptional,
} from 'class-validator';

import { DecisionStatus } from '../application-decision.entity';

export class UpdateApplicationDecisionDto {
  @IsOptional()
  @IsEnum(DecisionStatus)
  status?: DecisionStatus;

  @IsOptional()
  @IsString()
  reason?: string;
}
