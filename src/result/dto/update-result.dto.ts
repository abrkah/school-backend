import { IsOptional, IsNumber } from 'class-validator';

export class UpdateResultDto {
  @IsOptional()
  @IsNumber()
  score?: number;

  @IsOptional()
  examId?: string;

  @IsOptional()
  assignmentId?: string;

  @IsOptional()
  studentId?: string;

  @IsOptional()
  updatedById?: string;
}
