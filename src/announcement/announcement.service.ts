import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Announcement } from './entities/announcement.entity';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';
import { Class } from 'src/class/entities/class.entity';

@Injectable()
export class AnnouncementService {
  constructor() // @InjectRepository(Announcement)
  // private readonly announcementRepository: Repository<Announcement>,
  // @InjectRepository(Class)
  // private readonly classRepository: Repository<Class>,
  {}

  // // Create a new announcement
  // async create(
  //   createAnnouncementDto: CreateAnnouncementDto,
  // ): Promise<Announcement> {
  //   const { classId, ...rest } = createAnnouncementDto;
  //   const announcement = this.announcementRepository.create(rest);

  //   if (classId) {
  //     const classEntity = await this.classRepository.findOne({
  //       where: { id: classId },
  //     });
  //     if (!classEntity) {
  //       throw new NotFoundException(`Class with id ${classId} not found`);
  //     }
  //     announcement.class = classEntity;
  //   }

  //   return this.announcementRepository.save(announcement);
  // }

  // // Retrieve all announcements
  // async findAll(): Promise<Announcement[]> {
  //   return this.announcementRepository.find({ relations: ['class'] });
  // }

  // // Retrieve a single announcement by ID
  // async findOne(id: string): Promise<Announcement> {
  //   const announcement = await this.announcementRepository.findOne({
  //     where: { id },
  //     relations: ['class'],
  //   });
  //   if (!announcement) {
  //     throw new NotFoundException(`Announcement with id ${id} not found`);
  //   }
  //   return announcement;
  // }

  // // Update an existing announcement by ID
  // async update(
  //   id: string,
  //   updateAnnouncementDto: UpdateAnnouncementDto,
  // ): Promise<Announcement> {
  //   const announcement = await this.findOne(id);
  //   const { classId, ...rest } = updateAnnouncementDto;

  //   Object.assign(announcement, rest);

  //   if (classId) {
  //     const classEntity = await this.classRepository.findOne({
  //       where: { id: classId },
  //     });
  //     if (!classEntity) {
  //       throw new NotFoundException(`Class with id ${classId} not found`);
  //     }
  //     announcement.class = classEntity;
  //   }

  //   return this.announcementRepository.save(announcement);
  // }

  // // Delete an announcement by ID
  // async remove(id: string): Promise<void> {
  //   const announcement = await this.findOne(id);
  //   await this.announcementRepository.remove(announcement);
  // }

  // // Find announcements by class
  // async findByClass(classId: string): Promise<Announcement[]> {
  //   // Corrected type
  //   const classEntity = await this.classRepository.findOne({
  //     where: { id: classId },
  //   });
  //   if (!classEntity) {
  //     throw new NotFoundException(`Class with id ${classId} not found`);
  //   }
  //   return this.announcementRepository.find({
  //     where: { class: classEntity },
  //     relations: ['class'],
  //   });
  // }

  // // Count all announcements
  // async count(): Promise<number> {
  //   return this.announcementRepository.count();
  // }

  // // Check if an announcement exists
  // async exists(id: string): Promise<boolean> {
  //   const count = await this.announcementRepository.count({ where: { id } });
  //   return count > 0;
  // }
}
