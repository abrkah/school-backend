import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToMany,
} from 'typeorm';
import { Student } from 'src/student/entities/student.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Class } from 'src/class/entities/class.entity';
import { Admin } from 'src/admin/entities/admin.entity'; // Corrected import
import { v4 as uuidv4 } from 'uuid';
export enum AttendanceStatus {
  PRESENT = 'Present',
  ABSENT = 'Absent',
  LATE = 'Late',
}

@Entity()
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('date')
  date: Date; // Date of the lesson

  @Column({
    type: 'enum',
    enum: AttendanceStatus,
    default: AttendanceStatus.ABSENT,
  })
  status: AttendanceStatus; // Attendance status (e.g., present, absent, late)

  @Column({
    type: 'enum',
    enum: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    nullable: false,
  })
  day: string; // Day of the lesson

  @ManyToOne(() => Lesson, (lesson) => lesson.attendances, { nullable: false })
  lesson: Lesson; // The lesson this attendance belongs to

  @ManyToOne(() => Student, (student) => student.attendances, {
    nullable: false,
  })
  student: Student; // The student whose attendance is being recorded

  @ManyToOne(() => Teacher, (teacher) => teacher.attendances, {
    nullable: false,
  })
  teacher: Teacher; // The teacher conducting the lesson

  @ManyToMany(() => Class, (classEntity) => classEntity.attendances)
  classes: Class[];
  @Column({ nullable: true })
  createdBy: string; // User who created the attendance record

  @Column({ nullable: true })
  updatedBy: string; // User who last updated the attendance record

  @DeleteDateColumn({ nullable: true })
  deletedAt: Date; // Soft deletion date

  @CreateDateColumn()
  createdAt: Date; // Automatically set when the attendance record is created

  @UpdateDateColumn()
  updatedAt: Date; // Automatically updated whenever the attendance record is updated

  @ManyToOne(() => Admin, (admin) => admin.attendances, {
    onDelete: 'SET NULL',
  })
  admin: Admin; // Corrected relation to Admin entity
}
