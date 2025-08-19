import {
  IsString,
  IsNotEmpty,
  IsDate,
  IsUUID,
  IsArray,
  IsOptional,
} from 'class-validator';

export class CreateExamDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsDate()
  startTime: Date;

  @IsOptional()
  @IsDate()
  endTime?: Date;

  @IsNotEmpty()
  @IsArray()
  @IsUUID('all', { each: true })
  lessonIds: string[];

  @IsNotEmpty()
  @IsArray()
  @IsUUID('all', { each: true })
  classIds: string[];

  @IsNotEmpty()
  @IsUUID()
  subjectId: string;

  @IsNotEmpty()
  @IsArray()
  @IsUUID('all', { each: true })
  teacherIds: string[];

  @IsNotEmpty()
  @IsArray()
  @IsUUID('all', { each: true })
  userIds: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  createdByIds?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  updatedByIds?: string[];
}
