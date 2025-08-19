import {
  IsOptional,
  IsString,
  IsEmail,
  IsUUID,
  IsEnum,
  IsDate,
  IsPhoneNumber,
} from 'class-validator';

export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsPhoneNumber()
  phone_number?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  student_image?: string;

  @IsOptional()
  @IsEnum(['Male', 'Female', 'Other'])
  gender?: 'Male' | 'Female' | 'Other';

  @IsOptional()
  @IsDate()
  enrollmentDate?: Date;

  @IsOptional()
  @IsUUID()
  parentId?: string;

  @IsOptional()
  @IsUUID()
  classId?: string;

  @IsOptional()
  subjectIds?: string[];

  @IsOptional()
  @IsUUID()
  gradeId?: string;

  @IsOptional()
  isDeleted?: boolean;
  @IsUUID()
  roleId?: string;
}
