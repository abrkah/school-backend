import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAssignmentDto } from './dto/create-assignment.dto';
import { UpdateAssignmentDto } from './dto/update-assignment.dto';
import { Assignment } from './entities/assignment.entity';
import { Lesson } from '../lesson/entities/lesson.entity';
import { Subject } from '../subject/entities/subject.entity';
import { Teacher } from '../teacher/entities/teacher.entity';
import { Class } from '../class/entities/class.entity';
import { User } from '../user/entities/user.entity';

@Injectable()
export class AssignmentService {
  constructor() // @InjectRepository(Assignment)
  // private readonly assignmentRepository: Repository<Assignment>,

  // @InjectRepository(Lesson)
  // private readonly lessonRepository: Repository<Lesson>,

  // @InjectRepository(Subject)
  // private readonly subjectRepository: Repository<Subject>,

  // @InjectRepository(Teacher)
  // private readonly teacherRepository: Repository<Teacher>,

  // @InjectRepository(Class)
  // private readonly classRepository: Repository<Class>,

  // @InjectRepository(User)
  // private readonly userRepository: Repository<User>,
  {}
  // async create(createAssignmentDto: CreateAssignmentDto): Promise<Assignment> {
  //   const lesson = await this.lessonRepository.findOne({
  //     where: { id: createAssignmentDto.lessonId },
  //   });
  //   const subject = await this.subjectRepository.findOne({
  //     where: { id: createAssignmentDto.subjectId },
  //   });
  //   const teacher = await this.teacherRepository.findOne({
  //     where: { id: createAssignmentDto.teacherId },
  //   });
  //   const createdBy = createAssignmentDto.createdBy
  //     ? await this.userRepository.findOne({
  //         where: { id: createAssignmentDto.createdBy },
  //       })
  //     : null;
  //   const classes = createAssignmentDto.classes
  //     ? await this.classRepository.findByIds(createAssignmentDto.classes)
  //     : [];

  //   const assignment = this.assignmentRepository.create({
  //     lesson, // Assign whole lesson entity
  //     subject, // Assign whole subject entity
  //     teacher, // Assign whole teacher entity
  //     classes, // Assign the whole class entities
  //     createdBy, // Assign createdBy if exists
  //     title: createAssignmentDto.title,
  //     startTime: createAssignmentDto.startTime,
  //     endTime: createAssignmentDto.endTime,
  //   });

  //   return await this.assignmentRepository.save(assignment);
  // }

  // async update(
  //   id: string,
  //   updateAssignmentDto: UpdateAssignmentDto,
  // ): Promise<Assignment | null> {
  //   const assignment = await this.assignmentRepository.findOne({
  //     where: { id },
  //     relations: ['lesson', 'subject', 'teacher', 'classes'],
  //   });

  //   if (!assignment) {
  //     throw new Error('Assignment not found');
  //   }

  //   const lesson = updateAssignmentDto.lessonId
  //     ? await this.lessonRepository.findOne({
  //         where: { id: updateAssignmentDto.lessonId },
  //       })
  //     : assignment.lesson;
  //   if (updateAssignmentDto.lessonId && !lesson) {
  //     throw new Error('Lesson not found');
  //   }

  //   const subject = updateAssignmentDto.subjectId
  //     ? await this.subjectRepository.findOne({
  //         where: { id: updateAssignmentDto.subjectId },
  //       })
  //     : assignment.subject;
  //   if (updateAssignmentDto.subjectId && !subject) {
  //     throw new Error('Subject not found');
  //   }

  //   const teacher = updateAssignmentDto.teacherId
  //     ? await this.teacherRepository.findOne({
  //         where: { id: updateAssignmentDto.teacherId },
  //       })
  //     : assignment.teacher;
  //   if (updateAssignmentDto.teacherId && !teacher) {
  //     throw new Error('Teacher not found');
  //   }

  //   const updatedBy = updateAssignmentDto.updatedBy
  //     ? await this.userRepository.findOne({
  //         where: { id: updateAssignmentDto.updatedBy },
  //       })
  //     : null;

  //   const classes = updateAssignmentDto.classes
  //     ? await this.classRepository.findByIds(updateAssignmentDto.classes)
  //     : assignment.classes;

  //   assignment.lesson = lesson;
  //   assignment.subject = subject;
  //   assignment.teacher = teacher;
  //   assignment.classes = classes;
  //   assignment.updatedBy = updatedBy;
  //   assignment.title = updateAssignmentDto.title;
  //   assignment.startTime = updateAssignmentDto.startTime;
  //   assignment.endTime = updateAssignmentDto.endTime;

  //   return await this.assignmentRepository.save(assignment);
  // }

  // async findOne(id: string): Promise<Assignment> {
  //   const assignment = await this.assignmentRepository.findOne({
  //     where: { id },
  //     relations: ['lesson', 'subject', 'teacher', 'classes'],
  //   });

  //   if (!assignment) {
  //     throw new Error('Assignment not found');
  //   }

  //   return assignment;
  // }

  // async findAll(): Promise<Assignment[]> {
  //   return await this.assignmentRepository.find({
  //     relations: ['lesson', 'subject', 'teacher', 'classes'],
  //   });
  // }
}
