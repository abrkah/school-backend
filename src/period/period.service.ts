import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Period } from './entities/period.entity';
import { CreatePeriodDto } from './dto/create-period.dto';
import { UpdatePeriodDto } from './dto/update-period.dto';

@Injectable()
export class PeriodService {
  constructor(
    @InjectRepository(Period)
    private periodRepository: Repository<Period>,
  ) {}

  // async findAll(): Promise<Period[]> {
  //   return await this.periodRepository.find({
  //     relations: ['class', 'student', 'teacher'],
  //   });
  // }

  // async findOne(id: number): Promise<Period> {
  //   const period = await this.periodRepository.findOne({
  //     where: { id },
  //     relations: ['class', 'student', 'teacher'],
  //   });

  //   if (!period) {
  //     throw new NotFoundException(`Period with ID ${id} not found`);
  //   }
  //   return period;
  // }

  // async create(createPeriodDto: CreatePeriodDto): Promise<Period> {
  //   const period = this.periodRepository.create(createPeriodDto);
  //   return await this.periodRepository.save(period);
  // }

  // async update(id: number, updatePeriodDto: UpdatePeriodDto): Promise<Period> {
  //   await this.findOne(id);
  //   await this.periodRepository.update(id, updatePeriodDto);
  //   return this.findOne(id);
  // }

  // async delete(id: number): Promise<void> {
  //   await this.findOne(id);
  //   await this.periodRepository.delete(id);
  // }
}
