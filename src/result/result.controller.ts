// src/result/result.controller.ts
import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Delete,
  Query,
  Req,
  Request,
} from '@nestjs/common';
import { ResultService } from './result.service';
import { CreateResultDto } from './dto/create-result.dto';
import { UpdateResultDto } from './dto/update-result.dto';
import { Result } from './entities/result.entity';

@Controller('results')
export class ResultController {
  constructor(private readonly resultService: ResultService) {}

  // Create a new result

  // @Post()
  // async create(
  //   @Body() createResultDto: CreateResultDto,
  //     @Request() req:any,
  // ): Promise<string> {
  //   const userId = req.user?.id; // Assuming you have authentication middleware that adds `user` to the request
  //   return this.resultService.create(createResultDto, userId);
  // }

  // // Update an existing result
  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateResultDto: UpdateResultDto,
  // ): Promise<Result> {
  //   return this.resultService.update(id, updateResultDto);
  // }

  // // Delete a result (soft delete)
  // @Delete(':id')
  // async delete(@Param('id') id: string): Promise<void> {
  //   return this.resultService.delete(id);
  // }

  // // Get a result by its ID
  // @Get(':id')
  // async findOne(@Param('id') id: string): Promise<Result> {
  //   return this.resultService.findOne(id);
  // }

  // // Get all results with pagination
  // @Get()
  // async findAll(
  //   @Query('page') page: number = 1,
  //   @Query('limit') limit: number = 10,
  // ): Promise<Result[]> {
  //   return this.resultService.findAll(page, limit);
  // }
}
