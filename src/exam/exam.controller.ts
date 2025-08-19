import { Controller, Post, Body, Put, Param, Get } from '@nestjs/common';
import { ExamService } from './exam.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';

@Controller('exams')
export class ExamController {
  constructor(private readonly examService: ExamService) {}

  // @Post()
  // async create(@Body() createExamDto: CreateExamDto) {
  //   return this.examService.create(createExamDto);
  // }

  // @Put(':id')
  // async update(@Param('id') id: string, @Body() updateExamDto: UpdateExamDto) {
  //   return this.examService.update(id, updateExamDto);
  // }

  // @Get()
  // async findAll() {
  //   return this.examService.findAll();
  // }

  // @Get(':id')
  // async findOne(@Param('id') id: string) {
  //   return this.examService.findOne(id);
  // }
}
