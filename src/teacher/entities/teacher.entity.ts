// src/teacher/entities/teacher.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Class } from 'src/class/entities/class.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Department } from 'src/department/entities/department.entity';

@Entity()
export class Teacher {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  address: string;

  @Column({ nullable: true })
  img: string;

  @Column()
  sex: string;

  @Column()
  hireDate: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  salary: number;

  @ManyToOne(() => Department, (department) => department.teachers, {
    nullable: true,
  })
  @JoinColumn({ name: 'department_id' })
  department: Department;

  @Column({ nullable: true })
  department_id: number;

  @ManyToMany(() => Class, (classEntity) => classEntity.teachers)
  @JoinTable({ name: 'teacher-class' })
  classes: Class[];

  @ManyToMany(() => Subject, (subject) => subject.teachers)
  @JoinTable({ name: 'teacher-subject' })
  subjects: Subject[];

  @ManyToMany(() => Exam, (exam) => exam.createdBy)
  createdExams: Exam[];

  @ManyToMany(() => Exam, (exam) => exam.updatedBy)
  updatedExams: Exam[];

  @OneToMany(() => Assignment, (assignment) => assignment.teacher)
  assignments: Assignment[];

  @OneToMany(() => Attendance, (attendance) => attendance.teacher)
  attendances: Attendance[];

  @OneToMany(() => Lesson, (lesson) => lesson.teacher)
  lessons: Lesson[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
