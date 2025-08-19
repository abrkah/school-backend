import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { EventService } from './event.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Event } from './entities/event.entity';

@Controller('events')
export class EventController {
  constructor(private readonly eventService: EventService) {}

  // Create a new event
  @Post("create")
  async create(@Body() createEventDto: CreateEventDto): Promise<Event | null> {
    return this.eventService.create(createEventDto);
  }

  @Get()
findAll(){
  return this.eventService.findAll()
}
  // // Get event by ID
  // @Get(':id')
  // async findOne(@Param('id') id: string): Promise<Event |null> {
  //   return this.eventService.findOne(id);
  // }

  // // Update event by ID
  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() updateEventDto: UpdateEventDto,
  // ): Promise<Event> {
  //   return this.eventService.update(id, updateEventDto);
  // }

  // // Delete event by ID
  // @Delete(':id')
  // async remove(@Param('id') id: string): Promise<void> {
  //   return this.eventService.remove(id);
  // }
}
