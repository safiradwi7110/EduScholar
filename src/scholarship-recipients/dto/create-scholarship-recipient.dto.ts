
import {
  IsUUID,
  IsString,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class CreateScholarshipRecipientDto {
  @IsUUID()
  applicationId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  recipientCode: string;
}
