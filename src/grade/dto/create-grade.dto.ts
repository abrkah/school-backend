import {
  IsString,
  IsUUID,
  IsOptional,
  IsArray,
  ArrayUnique,
} from 'class-validator';

export class CreateGradeDto {
  @IsString()
  level: string;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsUUID('4', { each: true })
  studentIds?: string[];

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsUUID('4', { each: true })
  classIds?: string[];

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsUUID('4', { each: true })
  subjectIds?: string[];
}
