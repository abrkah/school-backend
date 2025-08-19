import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { Class } from 'src/class/entities/class.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { v4 as uuidv4 } from 'uuid';
@Entity()
export class Lesson {
  @PrimaryGeneratedColumn('uuid')
  id: string; // Unique identifier for the lesson

  @Column()
  name: string; // Name of the lesson (e.g., "Math 101")

  @Column('enum', {
    enum: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
  })
  day: string; // Day of the week the lesson is held

  @Column('time')
  startTime: string; // Start time of the lesson (e.g., "08:00")

  @Column('time')
  endTime: string; // End time of the lesson (e.g., "10:00")

  @ManyToMany(() => Class, (classroom) => classroom.lessons)
  class: Class[];

  @ManyToOne(() => Teacher, (teacher) => teacher.lessons, { nullable: false })
  teacher: Teacher; // The teacher who is teaching the lesson

  @ManyToOne(() => Subject, (subject) => subject.lessons, { nullable: false })
  subject: Subject; // The subject associated with this lesson

  @CreateDateColumn()
  createdAt: Date; // Timestamp when the lesson was created

  @UpdateDateColumn()
  updatedAt: Date; // Timestamp when the lesson was last updated

  @OneToMany(() => Assignment, (assignment) => assignment.lesson)
  assignments: Assignment[];
  @OneToMany(() => Attendance, (attendance) => attendance.lesson)
  attendances: Attendance[];
  @ManyToMany(() => Exam, (exam) => exam.lessons)
  exams: Exam[];
}
