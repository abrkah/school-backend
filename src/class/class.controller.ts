import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { ClassService } from './class.service';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { Class } from './entities/class.entity';

@Controller('classes')
export class ClassController {
  constructor(private readonly classService: ClassService) {}

   //Create a new class
   @Post("create")
   async create(@Body() createClassDto: CreateClassDto): Promise<Class> {
    return this.classService.create(createClassDto);
   }

  // // Get class by ID
  // @Get(':id')
  // async findOne(@Param('id') id: string): Promise<Class> {
  //   return this.classService.findOne(id);
  // }

  // // Get all classes
  @Get()
  async findAll(): Promise<Class[]> {
    return this.classService.findAll();
  }

  // // Update a class by ID
  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateClassDto: UpdateClassDto,
  // ): Promise<Class> {
  //   return this.classService.update(id, updateClassDto);
  // }

  // // Delete a class by ID
  // @Delete(':id')
  // async remove(@Param('id') id: string): Promise<void> {
  //   return this.classService.remove(id);
  // }
}
