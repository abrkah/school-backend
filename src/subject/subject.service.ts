import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subject } from './entities/subject.entity';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { Grade } from 'src/grade/entities/grade.entity';

@Injectable()
export class SubjectService {
  constructor(
    @InjectRepository(Subject)
    private readonly subjectRepository: Repository<Subject>,
    @InjectRepository(Grade)
    private readonly gradeRepository: Repository<Grade>,
  ) {}

  async create(createSubjectDto: CreateSubjectDto): Promise<Subject> {
    const { name, description, grade: gradeId } = createSubjectDto;

    const grade = await this.gradeRepository.findOneBy({ id: gradeId });
    if (!grade) {
      throw new Error('Grade not found');
    }

    const subject = this.subjectRepository.create({
      name: name,
      description,
      grades: [grade],
    });

    return this.subjectRepository.save(subject);
  }
    async findAll(): Promise<Subject[]> {
    return this.subjectRepository.find({
      relations: ['grades'], // eager load grades relation
      where: { isDeleted: false }, // exclude soft-deleted subjects if you want
    });
  }
}
