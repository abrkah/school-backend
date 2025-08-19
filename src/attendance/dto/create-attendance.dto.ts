// src/attendance/dto/attendance.dto.ts
import {
  IsEnum,
  IsNotEmpty,
  IsString,
  IsArray,
  IsUUID,
  IsOptional,
  IsDate,
} from 'class-validator';
import { AttendanceStatus } from '../entities/attendance.entity';
import { Type } from 'class-transformer';

export class CreateAttendanceDto {
  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;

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
  @IsUUID()
  lessonId: string;

  @IsNotEmpty()
  @IsUUID()
  studentId: string;

  @IsNotEmpty()
  @IsUUID()
  teacherId: string;

  @IsArray()
  @IsUUID('4', { each: true })
  @IsOptional()
  classIds?: string[];

  @IsOptional()
  @IsString()
  createdBy?: string;

  @IsOptional()
  @IsString()
  updatedBy?: string;
}
