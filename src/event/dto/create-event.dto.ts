import {
  IsNotEmpty,
  IsArray,
  IsDate,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateEventDto {
  @IsNotEmpty()
  @IsString()
  title: string;
  @IsDate()
  @IsNotEmpty()
  @IsString()
  date: Date;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsDate()
  startTime: Date;

  @IsNotEmpty()
  @IsDate()
  endTime: Date;

  // @IsOptional()
  // createdBy: string; // User ID of the creator

  // @IsOptional()
  // updatedBy: string; // User ID of the updater (optional)

  @IsArray()
  @IsOptional()
  classes: number[]; // List of Class IDs associated with the event
}
