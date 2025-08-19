import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Parent } from 'src/parent/entities/parent.entity';
import { Class } from 'src/class/entities/class.entity';
import { Grade } from 'src/grade/entities/grade.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Result } from 'src/result/entities/result.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Role } from 'src/role/entities/role.entity';
import { User } from 'src/user/entities/user.entity';
import { Department } from 'src/department/entities/department.entity';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  first_name: string;

  @Column({ length: 50 })
  last_name: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ length: 15, nullable: true })
  phone_number: string | null;

  @Column({ length: 255, nullable: true })
  address: string | null;

  @Column({ length: 255, nullable: true })
  student_image: string | null;

  @Column({ type: 'enum', enum: ['Male', 'Female', 'Other'], nullable: true })
  gender: 'Male' | 'Female' | 'Other' | null;

  @Column({ type: 'date' })
  enrollmentDate: Date;

  @ManyToOne(() => Parent, (parent) => parent.students, {
    onDelete: 'SET NULL',
  })
  parent: Parent | null;

  @ManyToOne(() => Class, (classroom) => classroom.students)
  class: Class;

  @ManyToMany(() => Subject, (subject) => subject.students)
  @JoinTable({
    name: 'student_subject',
    joinColumn: {
      name: 'student_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'subject_id',
      referencedColumnName: 'id',
    },
  })
  subjects: Subject[];
  @OneToOne(() => User, (user) => user.student) // The reverse relation
  user: User;
  @OneToMany(() => Result, (result) => result.student)
  results: Result[];

  @OneToMany(() => Attendance, (attendance) => attendance.student)
  attendances: Attendance[];

  @ManyToOne(() => Grade, (grade) => grade.students, { nullable: false })
  grade: Grade;

  @ManyToMany(() => Exam, (exam) => exam.students)
  exams: Exam[];

  @Column({ default: false })
  isDeleted: boolean;
  @ManyToOne(() => Role, (role) => role.students)
  role: Role;
  @ManyToOne(() => Department, (department) => department.students, {
    nullable: true,
  })
  @JoinColumn({ name: 'department_id' })
  department: Department;

  @Column({ nullable: true })
  department_id: number;
}
