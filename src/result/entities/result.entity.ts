import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { Student } from 'src/student/entities/student.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { User } from 'src/user/entities/user.entity';
import { v4 as uuidv4 } from 'uuid';
@Entity()
export class Result {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int', nullable: false })
  score: number;

  @ManyToOne(() => Exam, (exam) => exam.results, { nullable: true })
  exam: Exam; // The exam this result belongs to

  @ManyToOne(() => Assignment, (assignment) => assignment.results, {
    nullable: true,
  })
  assignment: Assignment; // The assignment this result belongs to

  @ManyToOne(() => Student, (student) => student.results, { nullable: false })
  student: Student; // The student who received the result

  @ManyToOne(() => User, { nullable: true })
  createdBy: User; // User who created the result

  @ManyToOne(() => User, { nullable: true })
  updatedBy: User; // User who last updated the result
  @DeleteDateColumn({ nullable: true })
  deletedAt: Date; // Soft deletion date

  @CreateDateColumn()
  createdAt: Date; // Automatically set when the result is created

  @UpdateDateColumn()
  updatedAt: Date; // Automatically updated whenever the result is updated

  // @ManyToOne(() => Admin, (admin) => admin.results, { onDelete: 'SET NULL' })
  // admin: Admin;
}
