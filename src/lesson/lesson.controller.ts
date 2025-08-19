import { Controller, Post, Body, Put, Param, Get } from '@nestjs/common';
import { LessonService } from './lesson.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Controller('lessons')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  // @Post()
  // async create(@Body() createLessonDto: CreateLessonDto) {
  //   return this.lessonService.create(createLessonDto);
  // }

  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateLessonDto: UpdateLessonDto,
  // ) {
  //   return this.lessonService.update(id, updateLessonDto);
  // }

  // @Get()
  // async findAll() {
  //   return this.lessonService.findAll();
  // }

  // @Get(':id')
  // async findOne(@Param('id') id: string) {
  //   return this.lessonService.findOne(id);
  // }
}
