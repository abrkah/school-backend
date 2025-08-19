import {
  IsString,
  IsNotEmpty,
  IsDate,
  IsOptional,
  IsArray,
  IsUUID,
} from 'class-validator';

export class CreateAssignmentDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsDate()
  @IsNotEmpty()
  startTime: Date;

  @IsDate()
  @IsOptional()
  endTime?: Date;

  @IsUUID()
  @IsNotEmpty()
  lessonId: string;

  @IsArray()
  @IsNotEmpty()
  @IsUUID('all', { each: true })
  classes: string[];

  @IsUUID()
  @IsNotEmpty()
  subjectId: string;

  @IsUUID()
  @IsNotEmpty()
  teacherId: string;

  @IsOptional()
  @IsUUID()
  createdBy?: string;

  @IsOptional()
  @IsUUID()
  updatedBy?: string;
}
