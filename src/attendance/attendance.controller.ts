// src/attendance/attendance.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { Attendance } from './entities/attendance.entity';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Controller('attendances')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  // // Create a new attendance record
  // @Post()
  // async create(
  //   @Body() createAttendanceDto: CreateAttendanceDto,
  // ): Promise<Attendance> {
  //   return this.attendanceService.create(createAttendanceDto);
  // }

  // // Get all attendance records
  // @Get()
  // async findAll(): Promise<Attendance[]> {
  //   return this.attendanceService.findAll();
  // }

  // // Get a single attendance record by ID
  // @Get(':id')
  // async findOne(@Param('id') id: string): Promise<Attendance> {
  //   return this.attendanceService.findOne(id);
  // }

  // // Update an attendance record
  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateAttendanceDto: UpdateAttendanceDto,
  // ): Promise<Attendance> {
  //   return this.attendanceService.update(id, updateAttendanceDto);
  // }

  // // Soft delete an attendance record
  // @Delete(':id')
  // async remove(@Param('id') id: string): Promise<void> {
  //   return this.attendanceService.remove(id);
  // }
}
