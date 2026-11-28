
import {
  IsUUID,
  IsOptional,
  IsString,
  IsNotEmpty,
} from 'class-validator';

export class CreateApplicationDto {
  @IsUUID()
  scholarshipId: string;

  @IsUUID()
  studentId: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  motivation?: string;
}
