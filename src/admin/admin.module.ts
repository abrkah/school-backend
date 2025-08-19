// src/admin/admin.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { Admin } from './entities/admin.entity'; // Import Admin entity

@Module({
  imports: [
    TypeOrmModule.forFeature([Admin]), // Import the Admin repository here
  ],
  providers: [AdminService],
  controllers: [AdminController],
  exports: [AdminService], // If you need to export AdminService for use in other modules
})
export class AdminModule {}
