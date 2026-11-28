import {
  IsUUID,
  IsString,
  IsNotEmpty,
} from 'class-validator';

export class CreateApplicationDocumentDto {
  @IsUUID()
  applicationId: string;

  @IsUUID()
  requirementId: string;

  @IsString()
  @IsNotEmpty()
  documentName: string;

  @IsString()
  @IsNotEmpty()
  filePath: string;
}