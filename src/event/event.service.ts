import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Class } from 'src/class/entities/class.entity';


@Injectable()
export class EventService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,

    @InjectRepository(Class)
    private readonly classRepository: Repository<Class>,
  ) {}

 

  async create(createEventDto: CreateEventDto): Promise<Event> {
    const { title, description, startTime, endTime, date, classes } =
      createEventDto;
  
    const event = new Event();
    event.title = title;
    event.description = description;
    event.startTime = startTime;
    event.endTime = endTime;
    event.date = date;
  
    if (classes?.length) {
      event.classes = await this.classRepository.find({
        where: { id: In(classes) },
      });
    }
  
   
    return await this.eventRepository.save(event);
  }
  

  async findAll(): Promise<Event[]> {
    return this.eventRepository.find({
      relations: ['classes'],
      order: { startTime: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['classes'],
    });

    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }

    return event;
  }

  async update(id: string, updateEventDto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(id);

    const { title, description, startTime, endTime, date, classes } =
      updateEventDto;

    event.title = title;
    event.description = description;
    event.startTime = startTime;
    event.endTime = endTime;
    event.date = date;

    if (classes && classes.length > 0) {
      event.classes = await this.classRepository.find({
        where: { id: In(classes) },
      });
    } else {
      event.classes = [];
    }

    return await this.eventRepository.save(event);
  }

  async remove(id: string): Promise<void> {
    const event = await this.findOne(id);
    await this.eventRepository.remove(event);
  }
}
