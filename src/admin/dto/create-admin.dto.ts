// src/admin/dto/create-admin.dto.ts

import { IsNotEmpty, IsUUID } from 'class-validator';

export class CreateAdminDto {
  @IsUUID()
  @IsNotEmpty()
  parentId: string;

  @IsUUID()
  @IsNotEmpty()
  classId: string;

  @IsUUID()
  @IsNotEmpty()
  userId: string;
}
