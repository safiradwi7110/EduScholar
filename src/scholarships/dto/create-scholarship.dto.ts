import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsUUID,
  IsDateString,
  IsNumber,
  IsInt,
  Min,
  IsEnum,
} from 'class-validator';

import { ScholarshipStatus } from '../scholarships.entity';

export class CreateScholarshipDto {
  @IsUUID()
  providerId: string;

  @IsUUID()
  createdById: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsInt()
  @Min(1)
  quota: number;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsEnum(ScholarshipStatus)
  status?: ScholarshipStatus;
}