import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { Department } from 'src/department/entities/department.entity'; 
import { Subject } from 'src/subject/entities/subject.entity';

@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,

    @InjectRepository(Department)
    private readonly departmentRepository: Repository<Department>,

    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
  ) {}

  async create(createTeacherDto: CreateTeacherDto): Promise<Teacher> {
    const {
      department: departmentId,
      subjects: subjectIds,
      ...rest
    } = createTeacherDto;

    // Validate Department
    const department = await this.departmentRepository.findOne({
      where: { id: departmentId },
    });

    if (!department) {
      throw new BadRequestException(
        `Department with ID ${departmentId} not found`,
      );
    }

    // Validate Subjects
    if (!Array.isArray(subjectIds)) {
      throw new BadRequestException(`Subjects must be an array of IDs`);
    }

    const subjects = await this.subjectRepository.findBy({
      id: In(subjectIds),
    });

    if (subjects.length !== subjectIds.length) {
      throw new BadRequestException(`One or more subject IDs are invalid`);
    }

    // Create Teacher Entity
    const teacher = this.teacherRepository.create({
      ...rest,
      department,
      subjects,
    });

    return await this.teacherRepository.save(teacher);
  }

  async findAll(): Promise<Teacher[]> {
    return this.teacherRepository.find({
      relations: ['department', 'subjects'], // make sure relations are correct
    });
}}
