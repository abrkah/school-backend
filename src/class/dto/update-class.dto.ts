import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsArray,
  IsOptional,
} from 'class-validator';

export class UpdateClassDto {
  @IsString()
  @IsNotEmpty()
  name: string; // Name of the class

  @IsNumber()
  capacity: number; // Class capacity

  @IsOptional()
  @IsArray()
  grades?: string[]; // List of grade IDs associated with the class

  @IsOptional()
  @IsArray()
  teacherIds?: string[]; // List of teacher IDs associated with the class

  @IsOptional()
  @IsArray()
  studentIds?: string[]; // List of student IDs associated with the class

  @IsOptional()
  @IsArray()
  lessonIds?: string[]; // List of lesson IDs associated with the class

  @IsOptional()
  @IsArray()
  examIds?: string[]; // List of exam IDs associated with the class

  @IsOptional()
  @IsArray()
  assignmentIds?: string[]; // List of assignment IDs associated with the class

  @IsOptional()
  @IsArray()
  attendanceIds?: string[]; // List of attendance IDs associated with the class

  @IsOptional()
  @IsArray()
  announcementIds?: string[]; // List of announcement IDs associated with the class

  @IsOptional()
  isActive?: boolean; // Class status (active/inactive)
}
