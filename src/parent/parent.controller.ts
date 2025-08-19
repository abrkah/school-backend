import { Controller, Post, Body, Put, Param } from '@nestjs/common';
import { ParentService } from './parent.service';
import { CreateParentDto } from './dto/create-parent.dto';
import { UpdateParentDto } from './dto/update-parent.dto';

@Controller('parents')
export class ParentController {
  constructor(private readonly parentService: ParentService) {}

  @Post()
  async create(@Body() createParentDto: CreateParentDto) {
    return this.parentService.create(createParentDto);
  }

  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateParentDto: UpdateParentDto,
  // ) {
  //   return this.parentService.update(id, updateParentDto);
  // }
}
