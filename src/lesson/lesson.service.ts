import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from './entities/lesson.entity';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { UpdateLessonDto } from './dto/update-lesson.dto';
import { Class } from 'src/class/entities/class.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Exam } from 'src/exam/entities/exam.entity';

@Injectable()
export class LessonService {
  constructor() // @InjectRepository(Lesson)
  // private readonly lessonRepository: Repository<Lesson>,

  // @InjectRepository(Class)
  // private readonly classRepository: Repository<Class>,

  // @InjectRepository(Teacher)
  // private readonly teacherRepository: Repository<Teacher>,

  // @InjectRepository(Subject)
  // private readonly subjectRepository: Repository<Subject>,

  // @InjectRepository(Exam)
  // private readonly examRepository: Repository<Exam>,
  {}

  // async create(createLessonDto: CreateLessonDto): Promise<Lesson> {
  //   const lesson = new Lesson();

  //   // Find related entities with error handling if not found
  //   const teacher = createLessonDto.teacherId
  //     ? await this.teacherRepository.findOne({
  //         where: { id: createLessonDto.teacherId },
  //       })
  //     : null; // Or throw an error if teacher is required

  //   const subject = createLessonDto.subjectId
  //     ? await this.subjectRepository.findOne({
  //         where: { id: createLessonDto.subjectId },
  //       })
  //     : null; // Or throw an error if subject is required

  //   const classes = createLessonDto.classIds?.length
  //     ? await this.classRepository.findByIds(createLessonDto.classIds)
  //     : []; // Empty array if no classes are provided

  //   const exams = createLessonDto.examIds?.length
  //     ? await this.examRepository.findByIds(createLessonDto.examIds)
  //     : []; // Empty array if no exams are provided

  //   if (!teacher) {
  //     throw new NotFoundException('Teacher not found');
  //   }

  //   if (!subject) {
  //     throw new NotFoundException('Subject not found');
  //   }

  //   lesson.name = createLessonDto.name;
  //   lesson.day = createLessonDto.day;
  //   lesson.startTime = createLessonDto.startTime;
  //   lesson.endTime = createLessonDto.endTime;
  //   lesson.teacher = teacher; // Assigned teacher or null
  //   lesson.subject = subject; // Assigned subject or null
  //   lesson.class = classes; // Classes array (may be empty)
  //   lesson.exams = exams; // Exams array (may be empty)

  //   // Save and return the lesson
  //   return this.lessonRepository.save(lesson);
  // }

  // async update(id: string, updateLessonDto: UpdateLessonDto): Promise<Lesson> {
  //   const lesson = await this.lessonRepository.findOne({
  //     where: { id },
  //     relations: ['class', 'teacher', 'subject', 'exams'],
  //   });

  //   if (!lesson) {
  //     throw new Error('Lesson not found');
  //   }

  //   // Update properties if provided
  //   if (updateLessonDto.name) lesson.name = updateLessonDto.name;
  //   if (updateLessonDto.day) lesson.day = updateLessonDto.day;
  //   if (updateLessonDto.startTime) lesson.startTime = updateLessonDto.startTime;
  //   if (updateLessonDto.endTime) lesson.endTime = updateLessonDto.endTime;

  //   if (updateLessonDto.teacherId) {
  //     const teacher = await this.teacherRepository.findOne({
  //       where: { id: updateLessonDto.teacherId },
  //     });
  //     if (!teacher) {
  //       throw new NotFoundException('Teacher not found');
  //     }
  //     lesson.teacher = teacher;
  //   }

  //   if (updateLessonDto.subjectId) {
  //     const subject = await this.subjectRepository.findOne({
  //       where: { id: updateLessonDto.subjectId },
  //     });
  //     if (!subject) {
  //       throw new NotFoundException('Subject not found');
  //     }
  //     lesson.subject = subject;
  //   }

  //   if (updateLessonDto.classIds) {
  //     const classes = await this.classRepository.findByIds(
  //       updateLessonDto.classIds,
  //     );
  //     lesson.class = classes;
  //   }

  //   if (updateLessonDto.examIds) {
  //     const exams = await this.examRepository.findByIds(
  //       updateLessonDto.examIds,
  //     );
  //     lesson.exams = exams;
  //   }

  //   return this.lessonRepository.save(lesson);
  // }

  // async findAll(): Promise<Lesson[]> {
  //   return this.lessonRepository.find({
  //     relations: ['class', 'teacher', 'subject', 'exams'],
  //   });
  // }

  // async findOne(id: string): Promise<Lesson | null> {
  //   return this.lessonRepository.findOne({
  //     where: { id },
  //     relations: ['class', 'teacher', 'subject', 'exams'],
  //   });
  // }
}
