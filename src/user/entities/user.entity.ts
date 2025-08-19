import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { Role } from 'src/role/entities/role.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { Announcement } from 'src/announcement/entities/announcement.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Event } from 'src/event/entities/event.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Student } from 'src/student/entities/student.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Parent } from 'src/parent/entities/parent.entity';
import { v4 as uuidv4 } from 'uuid';
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // @Column({ unique: true, length: 50 })
  // username: string;

  // @Column({ length: 50 })
  // first_name: string;

  @Column()
  is_delated: boolean;
  // @Column({ length: 50 })
  // last_name: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ length: 255 })
  password: string;

  @Column({ length: 15, nullable: true })
  phone_number: string | null;

  @Column({ length: 255, nullable: true })
  user_image: string | null;

  @OneToOne(() => Admin, (admin) => admin.user)
  admin: Admin;

  @ManyToOne(() => Role, (role) => role.users)
  role: Role;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_at: Date;

  @OneToMany(() => Assignment, (assignment) => assignment.createdBy)
  createdAssignments: Assignment[];
  @OneToMany(() => Assignment, (assignment) => assignment.updatedBy)
  updatedAssignments: Assignment[];
  // @OneToMany(() => Event, (event) => event.createdBy)
  // createdEvents: Event[];

  @OneToOne(() => Student, (student) => student.user)
  @JoinColumn({ name: 'user-student' })
  student: Student;

  // @OneToOne(() => Teacher, (teacher) => teacher.user)
  // teacher: Teacher;

  @OneToOne(() => Parent, (parent) => parent.user)
  parent: Parent;

  // @OneToMany(() => Event, (event) => event.createdBy)
  // events: Event[];

  // @OneToMany(() => Event, (event) => event.updatedBy)
  // updatedEvents: Event[];
  @OneToMany(() => Announcement, (announcement) => announcement.created_by)
  createdby: Announcement[];

  // Relation to updated announcements (reverse side of updated_by)
  @OneToMany(() => Announcement, (announcement) => announcement.updated_by)
  updatedby: Announcement[];
}
