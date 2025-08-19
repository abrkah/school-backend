// import {
//   IsNotEmpty,
//   IsString,
//   IsEmail,
//   IsOptional,
//   IsUUID,
//   IsEnum,
//   IsDate,
//   IsPhoneNumber,
// } from 'class-validator';

// export class CreateStudentDto {
//   @IsNotEmpty()
//   @IsString()
//   first_name: string;

//   @IsNotEmpty()
//   @IsString()
//   last_name: string;

//   @IsNotEmpty()
//   @IsEmail()
//   email: string;

//   @IsOptional()
//   @IsPhoneNumber()
//   phone_number?: string;

//   @IsOptional()
//   @IsString()
//   address?: string;

//   @IsOptional()
//   @IsString()
//   student_image?: string;

//   @IsOptional()
//   @IsEnum(['Male', 'Female', 'Other'])
//   gender?: 'Male' | 'Female' | 'Other';

//   @IsNotEmpty()
//   @IsDate()
//   enrollmentDate: Date;

//   @IsOptional()
//   @IsUUID()
//   parentId?: string;

//   @IsOptional()
//   @IsUUID()
//   classId?: string;

//   @IsOptional()
//   subjectIds?: string[];

//   @IsNotEmpty()
//   @IsUUID()
//   gradeId: string;

//   @IsOptional()
//   isDeleted?: boolean;
//   @IsUUID()
//   roleId?: string;
import {
  IsNotEmpty,
  IsString,
  IsEmail,
  IsOptional,
  IsUUID,
  IsEnum,
  IsDate,
  IsPhoneNumber,
  IsArray,
} from 'class-validator';

class ParentDataDto {
  @IsNotEmpty()
  @IsString()
  first_name: string;

  @IsNotEmpty()
  @IsString()
  last_name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  @IsPhoneNumber()
  phone_number?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  profile_image?: string;

  @IsOptional()
  @IsEnum(['Male', 'Female', 'Other'])
  gender?: 'Male' | 'Female' | 'Other';

  @IsOptional()
  @IsUUID()
  roleId?: string;
}

export class CreateStudentDto {
  // Parent Data
  @IsNotEmpty()
  parentData: ParentDataDto;

  // Student Data
  @IsNotEmpty()
  @IsString()
  first_name: string;

  @IsNotEmpty()
  @IsString()
  last_name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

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

  @IsNotEmpty()
  @IsDate()
  enrollmentDate: Date;


  @IsOptional()
  @IsUUID()
  classId?: string;

  @IsOptional()
  @IsArray()
  subjectIds?: string[];

  @IsNotEmpty()
  @IsUUID()
  gradeId: string;

  @IsOptional()
  isDeleted?: boolean;

  @IsUUID()
  roleId?: string;
}
