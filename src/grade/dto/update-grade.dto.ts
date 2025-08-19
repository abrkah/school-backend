import { IsString, IsArray, IsUUID, IsOptional } from 'class-validator';

export class UpdateGradeDto {
  @IsOptional()
  @IsString()
  level?: string;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  studentIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  classIds?: string[];
}
