import { IsString, IsDate, IsUUID, IsArray, IsOptional } from 'class-validator';

export class UpdateExamDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsDate()
  startTime?: Date;

  @IsOptional()
  @IsDate()
  endTime?: Date;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  lessonIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  classIds?: string[];

  @IsOptional()
  @IsUUID()
  subjectId?: string;

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  teacherIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  userIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  createdByIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  updatedByIds?: string[];
}
