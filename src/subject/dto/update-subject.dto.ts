import { IsString, IsOptional, IsArray, IsBoolean } from 'class-validator';

export class UpdateSubjectDto {
  @IsOptional()
  @IsString()
  name?: string; // Optional

  @IsOptional()
  @IsString()
  description?: string; // Optional

  @IsOptional()
  @IsBoolean()
  isDeleted?: boolean; // Optional

  @IsOptional()
  @IsArray()
  teacherIds?: string[]; // Optional array of teacher IDs

  @IsOptional()
  @IsArray()
  examIds?: string[]; // Optional array of exam IDs

  @IsOptional()
  @IsArray()
  assignmentIds?: string[]; // Optional array of assignment IDs

  @IsOptional()
  @IsArray()
  lessonIds?: string[]; // Optional array of lesson IDs
}
