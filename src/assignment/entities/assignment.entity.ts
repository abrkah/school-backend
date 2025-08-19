import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  JoinTable,
  ManyToMany,
} from 'typeorm';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Class } from 'src/class/entities/class.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Result } from 'src/result/entities/result.entity'; // Import the Result entity
import { User } from 'src/user/entities/user.entity';
import { v4 as uuidv4 } from 'uuid';
import { IsOptional } from 'class-validator';
@Entity()
export class Assignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @IsOptional()
  @Column('timestamp')
  startTime?: Date | null;

  @IsOptional()
  @Column({ type: 'timestamp', nullable: true })
  endTime?: Date;

  @ManyToMany(() => Class, (classEntity) => classEntity.assignments, {
    cascade: true,
  })
  // This creates the join table for the Many-to-Many relationship
  classes: Class[];
  @ManyToOne(() => Lesson, (lesson) => lesson.assignments, { nullable: true })
  lesson: Lesson | null; // This allows lesson to be null

  @ManyToOne(() => Subject, (subject) => subject.assignments, {
    nullable: true,
  })
  subject: Subject | null; // This allows subject to be null

  @ManyToOne(() => Teacher, (teacher) => teacher.assignments, {
    nullable: true,
  })
  teacher: Teacher | null;

  @ManyToOne(() => User, (user) => user.createdAssignments, { nullable: true })
  createdBy: User | null; // This allows createdBy to be null

  @ManyToOne(() => User, (user) => user.updatedAssignments, { nullable: true })
  updatedBy: User | null; // This allows updatedBy to be null

  @DeleteDateColumn({ nullable: true })
  deletedAt: Date; // Soft deletion date

  @CreateDateColumn()
  createdAt: Date; // Automatically set when the assignment is created

  @UpdateDateColumn()
  updatedAt: Date; // Automatically updated whenever the assignment is updated

  @OneToMany(() => Result, (result) => result.assignment)
  results: Result[];
}
