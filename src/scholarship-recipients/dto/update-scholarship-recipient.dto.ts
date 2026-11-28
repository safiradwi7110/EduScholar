
import {
  IsString,
  IsOptional,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class UpdateScholarshipRecipientDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  recipientCode?: string;
}
