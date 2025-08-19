import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Class } from 'src/class/entities/class.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Result } from 'src/result/entities/result.entity';
import { User } from 'src/user/entities/user.entity';
import { v4 as uuidv4 } from 'uuid';
import { Student } from 'src/student/entities/student.entity';
@Entity()
export class Exam {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('timestamp')
  startTime: Date;

  @Column({ type: 'timestamp', nullable: true })
  endTime: Date;
  @ManyToMany(() => Lesson, (lesson) => lesson.exams, {
    nullable: false,
  })
  @JoinTable({ name: 'exam-lesson' }) // This creates the join table for the many-to-many relationship
  lessons: Lesson[];

  @ManyToMany(() => Class, (classEntity) => classEntity.exams)
  classes: Class[];

  @OneToMany(() => Result, (result) => result.exam)
  results: Result[];

  @ManyToOne(() => Subject, (subject) => subject.exams, {
    nullable: false,
  })
  subject: Subject;

  @ManyToMany(() => Teacher, (teacher) => teacher.createdExams, {
    nullable: true,
  })
  @JoinTable({ name: 'exam-teacher_creater' }) // Join table for createdBy relationship
  createdBy: Teacher[];

  @ManyToMany(() => Teacher, (teacher) => teacher.updatedExams, {
    nullable: true,
  })
  @JoinTable({ name: 'exam-teacher_updater' }) // Join table for updatedBy relationship
  updatedBy: Teacher[];
  //User who last updated the exam
  @DeleteDateColumn({ nullable: true })
  deletedAt: Date; // Soft deletion date

  @CreateDateColumn()
  createdAt: Date; // Automatically set when the exam is created

  @UpdateDateColumn()
  updatedAt: Date; // Automatically updated whenever the exam is updated
  @ManyToMany(() => Student, (student) => student.exams, { nullable: true })
  @JoinTable({ name: 'exam-student' }) // This decorator will create the join table between Exam and Student
  students: Student[];
}
