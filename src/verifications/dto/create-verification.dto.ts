
import {
  IsUUID,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';

import { VerificationStatus } from '../verification.entity';

export class CreateVerificationDto {
  @IsUUID()
  applicationDocumentId: string;

  @IsUUID()
  verifierId: string;

  @IsEnum(VerificationStatus)
  status: VerificationStatus;

  @IsOptional()
  @IsString()
  notes?: string;
}
