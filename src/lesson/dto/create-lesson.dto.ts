import { IsString, IsEnum, IsNotEmpty, IsArray, IsUUID } from 'class-validator';

export class CreateLessonDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEnum([
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ])
  day: string;

  @IsNotEmpty()
  @IsString()
  startTime: string;

  @IsNotEmpty()
  @IsString()
  endTime: string;

  @IsNotEmpty()
  @IsUUID('all', { each: true })
  classIds: string[];

  @IsNotEmpty()
  @IsUUID()
  teacherId: string;

  @IsNotEmpty()
  @IsUUID()
  subjectId: string;

  @IsArray()
  @IsUUID('all', { each: true })
  examIds: string[];
}
