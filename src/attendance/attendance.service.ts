// src/attendance/attendance.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Student } from 'src/student/entities/student.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Class } from 'src/class/entities/class.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,

    @InjectRepository(Lesson)
    private readonly lessonRepository: Repository<Lesson>,

    // @InjectRepository(Student)
    // private readonly studentRepository: Repository<Student>,

    // @InjectRepository(Teacher)
    // private readonly teacherRepository: Repository<Teacher>,

    // @InjectRepository(Class)
    // private readonly classRepository: Repository<Class>,

    // @InjectRepository(Admin)
    // private readonly adminRepository: Repository<Admin>,
  ) {}

  // Create Attendance with relationships
  // async create(createAttendanceDto: CreateAttendanceDto): Promise<Attendance> {
  //   const lesson = await this.lessonRepository.findOne({
  //     where: { id: createAttendanceDto.lessonId },
  //   });
  //   if (!lesson) {
  //     throw new NotFoundException(
  //       `Lesson with ID ${createAttendanceDto.lessonId} not found`,
  //     );
  //   }

  //   const student = await this.studentRepository.findOne({
  //     where: { id: createAttendanceDto.studentId },
  //   });
  //   if (!student) {
  //     throw new NotFoundException(
  //       `Student with ID ${createAttendanceDto.studentId} not found`,
  //     );
  //   }

  //   const teacher = await this.teacherRepository.findOne({
  //     where: { id: createAttendanceDto.teacherId },
  //   });
  //   if (!teacher) {
  //     throw new NotFoundException(
  //       `Teacher with ID ${createAttendanceDto.teacherId} not found`,
  //     );
  //   }

  //   const classes = createAttendanceDto.classIds
  //     ? await this.classRepository.findByIds(createAttendanceDto.classIds)
  //     : [];

  //   const attendance = this.attendanceRepository.create({
  //     ...createAttendanceDto,
  //     lesson,
  //     student,
  //     teacher,
  //     classes,
  //   });

  //   return await this.attendanceRepository.save(attendance);
  // }

  // // Get all attendance records
  // async findAll(): Promise<Attendance[]> {
  //   return await this.attendanceRepository.find({
  //     relations: ['lesson', 'student', 'teacher', 'classes'],
  //   });
  // }

  // // Find a specific attendance record by ID
  // async findOne(id: string): Promise<Attendance> {
  //   const attendance = await this.attendanceRepository.findOne({
  //     where: { id },
  //     relations: ['lesson', 'student', 'teacher', 'classes'],
  //   });
  //   if (!attendance) {
  //     throw new NotFoundException(`Attendance with ID ${id} not found`);
  //   }
  //   return attendance;
  // }

  // // Update an attendance record
  // async update(
  //   id: string,
  //   updateAttendanceDto: UpdateAttendanceDto,
  // ): Promise<Attendance> {
  //   const attendance = await this.attendanceRepository.findOne({
  //     where: { id },
  //     relations: ['lesson', 'student', 'teacher', 'classes'],
  //   });

  //   if (!attendance) {
  //     throw new NotFoundException(`Attendance with ID ${id} not found`);
  //   }

  //   const lesson = await this.lessonRepository.findOne({
  //     where: { id: updateAttendanceDto.lessonId },
  //   });
  //   const student = await this.studentRepository.findOne({
  //     where: { id: updateAttendanceDto.studentId },
  //   });
  //   const teacher = await this.teacherRepository.findOne({
  //     where: { id: updateAttendanceDto.teacherId },
  //   });

  //   if (updateAttendanceDto.classIds) {
  //     const classes = await this.classRepository.findByIds(
  //       updateAttendanceDto.classIds,
  //     );
  //     attendance.classes = classes;
  //   }

  //   attendance.status = updateAttendanceDto.status || attendance.status;
  //   attendance.date = updateAttendanceDto.date || attendance.date;
  //   attendance.day = updateAttendanceDto.day || attendance.day;
  //   attendance.lesson = lesson || attendance.lesson;
  //   attendance.student = student || attendance.student;
  //   attendance.teacher = teacher || attendance.teacher;
  //   attendance.updatedBy =
  //     updateAttendanceDto.updatedBy || attendance.updatedBy;

  //   return await this.attendanceRepository.save(attendance);
  // }

  // // Soft delete an attendance record
  // async remove(id: string): Promise<void> {
  //   const attendance = await this.attendanceRepository.findOne({
  //     where: { id },
  //   });
  //   if (!attendance) {
  //     throw new NotFoundException(`Attendance with ID ${id} not found`);
  //   }
  //   await this.attendanceRepository.softDelete(id);
  // }
}
