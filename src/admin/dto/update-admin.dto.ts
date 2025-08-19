// src/admin/dto/update-admin.dto.ts

import { IsOptional, IsUUID } from 'class-validator';

export class UpdateAdminDto {
  @IsOptional()
  @IsUUID()
  parentId?: string;

  @IsOptional()
  @IsUUID()
  classId?: string;

  @IsOptional()
  @IsUUID()
  userId?: string;
}
