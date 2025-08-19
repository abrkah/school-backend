import { Subject } from 'src/subject/entities/subject.entity';
import { Grade } from './entities/grade.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Student } from 'src/student/entities/student.entity';
import { Class } from 'src/class/entities/class.entity';
import { CreateGradeDto } from './dto/create-grade.dto';

@Injectable()
export class GradeService {
  constructor(
    @InjectRepository(Grade)
    private readonly gradeRepository: Repository<Grade>,

    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,

    @InjectRepository(Class)
    private readonly classRepository: Repository<Class>,

    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
  ) {}

  async create(createGradeDto: CreateGradeDto): Promise<Grade> {
    const grade = new Grade();

    const students = createGradeDto.studentIds?.length
      ? await this.studentRepository.findByIds(createGradeDto.studentIds)
      : [];

    const classes = createGradeDto.classIds?.length
      ? await this.classRepository.findByIds(createGradeDto.classIds)
      : [];

    const subjects = createGradeDto.subjectIds?.length
      ? await this.subjectRepository.findByIds(createGradeDto.subjectIds)
      : [];

    grade.level = createGradeDto.level;
    grade.students = students;
    grade.classes = classes;
    grade.subjects = subjects;

    return this.gradeRepository.save(grade);
  }
  async findAll(): Promise<Grade[]> {
    return this.gradeRepository.find({
      relations: ['students', 'classes', 'subjects'],
      order: {
        level: 'ASC', // optional: sort alphabetically
      },
    });
  }
}
