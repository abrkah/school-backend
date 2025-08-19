import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Class } from 'src/class/entities/class.entity';
import { Student } from 'src/student/entities/student.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { v4 as uuidv4 } from 'uuid';

@Entity()
export class Grade {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  level: string;

  @OneToMany(() => Student, (student) => student.grade)
  students: Student[]; // One grade can have many students
  @ManyToMany(() => Class, (classEntity) => classEntity.grades)
  @JoinTable({ name: 'grade-class' }) // This decorator creates the join table
  classes: Class[];
  @ManyToMany(() => Subject, (subject) => subject.grades, { cascade: true })
  @JoinTable({
    name: 'grade_subjects',
    joinColumn: { name: 'grade_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'subject_id', referencedColumnName: 'id' },
  })
  subjects: Subject[];
}
