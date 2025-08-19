import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
} from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Teacher } from './entities/teacher.entity';

@ApiTags('teachers')
@Controller('teachers')
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Post('create')
  @ApiResponse({
    status: 201,
    description: 'The teacher has been created successfully.',
  })
  @ApiResponse({ status: 400, description: 'Invalid input.' })
  create(@Body() createTeacherDto: CreateTeacherDto) {
    return this.teacherService.create(createTeacherDto); // Return the created teacher
  }

  @Get()
  @HttpCode(200)
  @ApiResponse({ status: 200, description: 'List of teachers returned.' })
  getAll(): Promise<Teacher[]> {
    return this.teacherService.findAll();
  }

  // @Get(':id')
  // @ApiResponse({ status: 200, description: 'The teacher was found.' })
  // @ApiResponse({ status: 404, description: 'Teacher not found.' })
  // findOne(@Param('id') id: string) {
  //   return this.teacherService.findOne(id); // Fetch teacher by ID
  // }

  // @Patch(':id')
  // @ApiResponse({ status: 200, description: 'The teacher has been updated.' })
  // @ApiResponse({ status: 404, description: 'Teacher not found.' })
  // update(@Param('id') id: string, @Body() updateTeacherDto: UpdateTeacherDto) {
  //   return this.teacherService.update(id, updateTeacherDto); // Update teacher
  // }

  // @Delete(':id')
  // @ApiResponse({ status: 200, description: 'The teacher has been removed.' })
  // @ApiResponse({ status: 404, description: 'Teacher not found.' })
  // remove(@Param('id') id: string) {
  //   return this.teacherService.remove(id); // Remove teacher
  // }
}
