import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  JoinTable,
} from 'typeorm';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Student } from 'src/student/entities/student.entity';
import { v4 as uuidv4 } from 'uuid';
import { Grade } from 'src/grade/entities/grade.entity';
@Entity()
export class Subject {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Changed from string to number for auto-incremented ID

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: false }) // Add the isDeleted column
  isDeleted: boolean; // Soft delete field

  @ManyToMany(() => Teacher, (teacher) => teacher.subjects)
  teachers: Teacher[];
  @ManyToMany(() => Student, (student) => student.subjects)
  students: Student[];
  @OneToMany(() => Exam, (exam) => exam.subject)
  exams: Exam[];

  @OneToMany(() => Assignment, (assignment) => assignment.subject)
  assignments: Assignment[];

  @OneToMany(() => Lesson, (lesson) => lesson.subject)
  lessons: Lesson[];

  @ManyToMany(() => Grade, (grade) => grade.subjects)
  grades: Grade[];
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
