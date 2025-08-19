import {
  IsOptional,
  IsString,
  IsEmail,
  IsNotEmpty,
  IsDate,
} from 'class-validator';

export class UpdateUserDto {
  @IsNotEmpty()
  @IsDate()
  enrollmentDate: Date;
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  password?: string;

  @IsOptional()
  @IsString()
  user_image?: string;
}
