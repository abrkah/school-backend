import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Student } from 'src/student/entities/student.entity';

@Entity()
export class Department {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @OneToMany(() => Teacher, (teacher) => teacher.department)
  teachers: Teacher[];
  @OneToMany(() => Student, (student) => student.department)
  students: Student[];
}
