import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam } from './entities/exam.entity';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Class } from 'src/class/entities/class.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class ExamService {
  constructor() // @InjectRepository(Exam)
  // private readonly examRepository: Repository<Exam>,

  // @InjectRepository(Lesson)
  // private readonly lessonRepository: Repository<Lesson>,

  // @InjectRepository(Class)
  // private readonly classRepository: Repository<Class>,

  // @InjectRepository(Teacher)
  // private readonly teacherRepository: Repository<Teacher>,

  // @InjectRepository(Subject)
  // private readonly subjectRepository: Repository<Subject>,

  // @InjectRepository(User)
  // private readonly userRepository: Repository<User>,
  {}
  // async create(createExamDto: CreateExamDto): Promise<Exam> {
  //   const exam = new Exam();

  //   // Find related entities
  //   const lessons = await this.lessonRepository.findByIds(
  //     createExamDto.lessonIds,
  //   );
  //   const classes = await this.classRepository.findByIds(
  //     createExamDto.classIds,
  //   );

  //   // Subject should be validated
  //   const subject = await this.subjectRepository.findOne({
  //     where: { id: createExamDto.subjectId },
  //   });
  //   if (!subject) {
  //     throw new Error('Subject not found');
  //   }

  //   const teachers = await this.teacherRepository.findByIds(
  //     createExamDto.teacherIds,
  //   );
  //   const users = await this.userRepository.findByIds(createExamDto.userIds);

  //   // Optional users for created and updated by
  //   const createdBy = createExamDto.createdByIds
  //     ? await this.userRepository.findByIds(createExamDto.createdByIds)
  //     : [];
  //   const updatedBy = createExamDto.updatedByIds
  //     ? await this.userRepository.findByIds(createExamDto.updatedByIds)
  //     : [];

  //   // Setting exam properties
  //   exam.title = createExamDto.title;
  //   exam.startTime = createExamDto.startTime;
  //   exam.endTime = createExamDto.endTime || new Date(); // Default to current date if undefined
  //   exam.lessons = lessons;
  //   exam.classes = classes;
  //   exam.subject = subject;
  //   exam.teachers = teachers;
  //   exam.users = users;
  //   exam.createdBy = createdBy;
  //   exam.updatedBy = updatedBy;

  //   // Save the exam entity
  //   return this.examRepository.save(exam);
  // }

  // async update(id: string, updateExamDto: UpdateExamDto): Promise<Exam> {
  //   const exam = await this.examRepository.findOne({
  //     where: { id },
  //     relations: ['lessons', 'classes', 'teachers', 'users'],
  //   });

  //   if (!exam) {
  //     throw new Error('Exam not found');
  //   }

  //   // Update exam properties
  //   if (updateExamDto.title) exam.title = updateExamDto.title;
  //   if (updateExamDto.startTime) exam.startTime = updateExamDto.startTime;
  //   if (updateExamDto.endTime) exam.endTime = updateExamDto.endTime;

  //   // Update related entities
  //   if (updateExamDto.lessonIds)
  //     exam.lessons = await this.lessonRepository.findByIds(
  //       updateExamDto.lessonIds,
  //     );
  //   if (updateExamDto.classIds)
  //     exam.classes = await this.classRepository.findByIds(
  //       updateExamDto.classIds,
  //     );
  //   if (updateExamDto.subjectId) {
  //     const subject = await this.subjectRepository.findOne({
  //       where: { id: updateExamDto.subjectId },
  //     });

  //     if (!subject) {
  //       throw new Error('Subject not found');
  //     }

  //     exam.subject = subject;
  //   }

  //   if (updateExamDto.teacherIds)
  //     exam.teachers = await this.teacherRepository.findByIds(
  //       updateExamDto.teacherIds,
  //     );
  //   if (updateExamDto.userIds)
  //     exam.users = await this.userRepository.findByIds(updateExamDto.userIds);
  //   if (updateExamDto.createdByIds)
  //     exam.createdBy = await this.userRepository.findByIds(
  //       updateExamDto.createdByIds,
  //     );
  //   if (updateExamDto.updatedByIds)
  //     exam.updatedBy = await this.userRepository.findByIds(
  //       updateExamDto.updatedByIds,
  //     );

  //   return this.examRepository.save(exam);
  // }

  // async findAll(): Promise<Exam[]> {
  //   return this.examRepository.find({
  //     relations: ['lessons', 'classes', 'teachers', 'users', 'subject'],
  //   });
  // }

  // async findOne(id: string): Promise<Exam | null> {
  //   return this.examRepository.findOne({
  //     where: { id },
  //     relations: ['lessons', 'classes', 'teachers', 'users', 'subject'],
  //   });
  // }
}
