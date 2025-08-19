import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Class } from './entities/class.entity';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Student } from 'src/student/entities/student.entity';
import { Grade } from 'src/grade/entities/grade.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Announcement } from 'src/announcement/entities/announcement.entity';

@Injectable()
export class ClassService {
  constructor(
    @InjectRepository(Class)
    private readonly classRepository: Repository<Class>, // Injecting Class repository
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,
    @InjectRepository(Grade)
    private readonly gradeRepository: Repository<Grade>,
    @InjectRepository(Lesson)
    private readonly lessonRepository: Repository<Lesson>,
    @InjectRepository(Exam)
    private readonly examRepository: Repository<Exam>,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
    @InjectRepository(Announcement)
    private readonly announcementRepository: Repository<Announcement>,
  ) {}

  // Create a new class
  async create(createClassDto: CreateClassDto): Promise<Class> {
    const {
      grades,
      teacherIds,
      studentIds,
      lessonIds,
      examIds,
      assignmentIds,
      attendanceIds,
      announcementIds,
      ...classData
    } = createClassDto;

    // Validate associations if provided
    const gradesEntities = grades
      ? await this.gradeRepository.findByIds(grades)
      : [];
    const teachers = teacherIds
      ? await this.teacherRepository.findByIds(teacherIds)
      : [];
    const students = studentIds
      ? await this.studentRepository.findByIds(studentIds)
      : [];
    const lessons = lessonIds
      ? await this.lessonRepository.findByIds(lessonIds)
      : [];
    const exams = examIds ? await this.examRepository.findByIds(examIds) : [];
    const assignments = assignmentIds
      ? await this.assignmentRepository.findByIds(assignmentIds)
      : [];
    const attendances = attendanceIds
      ? await this.attendanceRepository.findByIds(attendanceIds)
      : [];
    const announcements = announcementIds
      ? await this.announcementRepository.findByIds(announcementIds)
      : [];

    // Throw BadRequestException if IDs do not exist
    // if (grades && !gradesEntities.length)
    //   throw new BadRequestException('Invalid grade IDs');
    // if (teacherIds && !teachers.length)
    //   throw new BadRequestException('Invalid teacher IDs');
    // if (studentIds && !students.length)
    //   throw new BadRequestException('Invalid student IDs');

    // Create the new class with the provided associations
    const newClass = this.classRepository.create({
      ...classData,
      grades: gradesEntities,
      teachers,
      students,
      lessons,
      exams,
      assignments,
      attendances,
      announcements,
    });

    // Save and return the new class entity
    return this.classRepository.save(newClass);
  }

  // Other service methods (update, find, etc.) can be added here

  // // Find class by ID
  // async findOne(id: string): Promise<Class> {
  //   const classEntity = await this.classRepository.findOne({
  //     where: { id },
  //     relations: [
  //       'grades',
  //       'teachers',
  //       'students',
  //       'lessons',
  //       'exams',
  //       'assignments',
  //       'attendances',
  //       'announcements',
  //     ],
  //   });

  //   if (!classEntity) {
  //     throw new NotFoundException('Class not found');
  //   }

  //   return classEntity;
  // }

  // Get all classes
  async findAll(): Promise<Class[]> {
    return this.classRepository.find({
      relations: [
        'grades',
        'teachers',
        'students',
        'lessons',
        'exams',
        'assignments',
        'attendances',
        'announcements',
      ],
    });
  }

  // // Update class by ID
  // async update(id: string, updateClassDto: UpdateClassDto): Promise<Class> {
  //   const classEntity = await this.findOne(id);
  //   if (!classEntity) {
  //     throw new NotFoundException('Class not found');
  //   }

  //   const {
  //     grades,
  //     teacherIds,
  //     studentIds,
  //     lessonIds,
  //     examIds,
  //     assignmentIds,
  //     attendanceIds,
  //     announcementIds,
  //     ...classData
  //   } = updateClassDto;

  //   // Validate associations
  //   const gradesEntities = grades
  //     ? await this.gradeRepository.findByIds(grades)
  //     : classEntity.grades;
  //   const teachers = teacherIds
  //     ? await this.teacherRepository.findByIds(teacherIds)
  //     : classEntity.teachers;
  //   const students = studentIds
  //     ? await this.studentRepository.findByIds(studentIds)
  //     : classEntity.students;
  //   const lessons = lessonIds
  //     ? await this.lessonRepository.findByIds(lessonIds)
  //     : classEntity.lessons;
  //   const exams = examIds
  //     ? await this.examRepository.findByIds(examIds)
  //     : classEntity.exams;
  //   const assignments = assignmentIds
  //     ? await this.assignmentRepository.findByIds(assignmentIds)
  //     : classEntity.assignments;
  //   const attendances = attendanceIds
  //     ? await this.attendanceRepository.findByIds(attendanceIds)
  //     : classEntity.attendances;
  //   const announcements = announcementIds
  //     ? await this.announcementRepository.findByIds(announcementIds)
  //     : classEntity.announcements;

  //   const updatedClass = this.classRepository.merge(classEntity, {
  //     ...classData,
  //     grades: gradesEntities,
  //     teachers,
  //     students,
  //     lessons,
  //     exams,
  //     assignments,
  //     attendances,
  //     announcements,
  //   });

  //   return this.classRepository.save(updatedClass);
  // }

  // // Delete class by ID
  // async remove(id: string): Promise<void> {
  //   const classEntity = await this.findOne(id);
  //   if (!classEntity) {
  //     throw new NotFoundException('Class not found');
  //   }
  //   await this.classRepository.remove(classEntity);
  // }
}
