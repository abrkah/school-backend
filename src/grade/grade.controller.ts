import { Controller, Post, Body, Put, Param, Get } from '@nestjs/common';
import { GradeService } from './grade.service';
import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';

@Controller('grades')
export class GradeController {
  constructor(private readonly gradeService: GradeService) {}

  // // Create a new grade
  @Post()
  async create(@Body() createGradeDto: CreateGradeDto) {
    return this.gradeService.create(createGradeDto);
   }

  // // Update an existing grade
  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateGradeDto: UpdateGradeDto,
  // ) {
  //   return this.gradeService.update(id, updateGradeDto);
  // }

  // Retrieve all grades
  @Get()
  async findAll() {
    return this.gradeService.findAll();
  }

  // // Retrieve a single grade by ID
  // @Get(':id')
  // async findOne(@Param('id') id: string) {
  //   return this.gradeService.findOne(id);
  // }
}
