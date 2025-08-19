import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
} from '@nestjs/common';
import { PeriodService } from './period.service';
import { CreatePeriodDto } from './dto/create-period.dto';
import { UpdatePeriodDto } from './dto/update-period.dto';

@Controller('periods')
export class PeriodController {
  constructor(private readonly periodService: PeriodService) {}

  // @Get()
  // async findAll() {
  //   return this.periodService.findAll();
  // }

  // @Get(':id')
  // async findOne(@Param('id') id: number) {
  //   return this.periodService.findOne(id);
  // }

  // @Post()
  // async create(@Body() createPeriodDto: CreatePeriodDto) {
  //   return this.periodService.create(createPeriodDto);
  // }

  // @Patch(':id')
  // async update(
  //   @Param('id') id: number,
  //   @Body() updatePeriodDto: UpdatePeriodDto,
  // ) {
  //   return this.periodService.update(id, updatePeriodDto);
  // }

  // @Delete(':id')
  // async remove(@Param('id') id: number) {
  //   return this.periodService.delete(id);
  // }
}
