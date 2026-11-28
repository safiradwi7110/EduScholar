
import {
  IsUUID,
  IsNumber,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  Min,
  MaxLength,
} from 'class-validator';

import { DisbursementStatus } from '../disbursement.entity';

export class CreateDisbursementDto {
  @IsUUID()
  recipientId: string;

  @IsNumber()
  @Min(0.01)
  amount: number;

  @IsDateString()
  disbursementDate: string;

  @IsOptional()
  @IsEnum(DisbursementStatus)
  status?: DisbursementStatus;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  referenceNumber?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
