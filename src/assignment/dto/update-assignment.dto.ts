import {
  IsString,
  IsNotEmpty,
  IsDate,
  IsOptional,
  IsArray,
  IsUUID,
} from 'class-validator';

export class UpdateAssignmentDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsDate()
  @IsOptional()
  startTime?: Date;

  @IsDate()
  @IsOptional()
  endTime?: Date;

  @IsUUID()
  @IsOptional()
  lessonId?: string;

  @IsArray()
  @IsOptional()
  @IsUUID('all', { each: true })
  classes?: string[];

  @IsUUID()
  @IsOptional()
  subjectId?: string;

  @IsUUID()
  @IsOptional()
  teacherId?: string;

  @IsUUID()
  @IsOptional()
  updatedBy?: string;
}
