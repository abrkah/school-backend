// src/class/entities/class.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Student } from 'src/student/entities/student.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Grade } from 'src/grade/entities/grade.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Announcement } from 'src/announcement/entities/announcement.entity';
import { Event } from 'src/event/entities/event.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { Schedule } from 'src/schedule/entities/schedule.entity';
import { v4 as uuidv4 } from 'uuid';
@Entity()
export class Class {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  capacity: number;

  @Column({ default: true })
  isActive: boolean;

  @ManyToMany(() => Grade, (grade) => grade.classes)
  grades: Grade[];

  @ManyToMany(() => Teacher, (teacher) => teacher.classes)
  teachers: Teacher[];

  // @ManyToOne(() => Admin, (admin) => admin.class, { nullable: true })
  // admin: Admin; // Adding the relationship to Admin

  @OneToMany(() => Student, (student) => student.class)
  students: Student[];

  @ManyToMany(() => Lesson, (lesson) => lesson.class)
  @JoinTable({ name: 'class-lesson' }) // This creates the join table for the many-to-many relationship
  lessons: Lesson[];

  @ManyToMany(() => Exam, (exam) => exam.classes)
  @JoinTable({ name: 'class-exam' }) // This creates the join table for the many-to-many relationship
  exams: Exam[];

  @ManyToMany(() => Assignment, (assignment) => assignment.classes)
  @JoinTable({ name: 'class-assignment' })
  assignments: Assignment[]; // Related assignments

  @ManyToMany(() => Attendance, (attendance) => attendance.classes, {
    nullable: false,
  })
  @JoinTable({ name: 'class-attendance' }) // This creates the join table for the many-to-many relationship
  attendances: Attendance[];

  @ManyToMany(() => Announcement, (announcement) => announcement.classes, {
    cascade: true,
  })
  @JoinTable({ name: 'class_announcement' })
  announcements: Announcement[];

  @ManyToMany(() => Event, (event) => event.classes, {
    nullable: false,
  })
  @JoinTable({ name: 'class-event' }) // This creates the join table for the many-to-many relationship
  events: Event[];
  @OneToMany(() => Schedule, (schedule) => schedule.class)
  schedules: Schedule[];
}
