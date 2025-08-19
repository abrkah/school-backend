// src/admin/entities/admin.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Parent } from 'src/parent/entities/parent.entity';
import { Class } from 'src/class/entities/class.entity';
import { Grade } from 'src/grade/entities/grade.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Result } from 'src/result/entities/result.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { User } from 'src/user/entities/user.entity';
import { IsUUID } from 'class-validator';

@Entity()
export class Admin {
  @PrimaryGeneratedColumn('uuid') // Use 'uuid' type for id
  @IsUUID()
  id: string;

  // @ManyToOne(() => Parent, (parent) => parent.admins, { onDelete: 'SET NULL' })
  // parent: Parent;

  @ManyToOne(() => Class, (classEntity) => classEntity.id)
  class: Class;

  @OneToOne(() => User, (user) => user.admin, { cascade: true })
  @JoinColumn() // This will create a foreign key in the User table
  user: User;

  @ManyToOne(() => Grade, (grade) => grade.id, { nullable: true })
  grade: Grade;

  @ManyToOne(() => Subject, (subject) => subject.id, { nullable: true })
  subject: Subject;

  // @OneToMany(() => Result, (result) => result.admin)
  // results: Result[];

  @OneToMany(() => Attendance, (attendance) => attendance.admin)
  attendances: Attendance[];
}
