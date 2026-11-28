
import {
  IsUUID,
  IsEnum,
  IsString,
  IsOptional,
} from 'class-validator';

import { DecisionStatus } from '../application-decision.entity';

export class CreateApplicationDecisionDto {
  @IsUUID()
  applicationId: string;

  @IsUUID()
  adminId: string;

  @IsEnum(DecisionStatus)
  status: DecisionStatus;

  @IsOptional()
  @IsString()
  reason?: string;
}
