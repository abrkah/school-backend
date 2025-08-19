import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { SubjectService } from './subject.service';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';
import { Subject } from './entities/subject.entity';

@Controller('subjects')
export class SubjectController {
  constructor(private readonly subjectService: SubjectService) {}

  @Post('create')
  async create(@Body() createSubjectDto: CreateSubjectDto): Promise<Subject> {
    return this.subjectService.create(createSubjectDto);
  }

  // @Get(':id')
  // async findById(@Param('id') id: string): Promise<Subject> {
  //   return this.subjectService.findById(id);
  // }

  @Get()
  async findAll(): Promise<Subject[]> {
    return this.subjectService.findAll();
  }

  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateSubjectDto: UpdateSubjectDto,
  // ): Promise<Subject> {
  //   return this.subjectService.update(id, updateSubjectDto);
  // }

  // @Delete(':id')
  // async remove(@Param('id') id: string): Promise<void> {
  //   return this.subjectService.remove(id);
  // }
}
