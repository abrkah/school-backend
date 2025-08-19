import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Result } from './entities/result.entity';
import { CreateResultDto } from './dto/create-result.dto';
import { UpdateResultDto } from './dto/update-result.dto';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Student } from 'src/student/entities/student.entity';
import { User } from 'src/user/entities/user.entity';
import { NotFoundException } from '@nestjs/common';
import { DeepPartial } from 'typeorm';

@Injectable()
export class ResultService {
  constructor(
    @InjectRepository(Result)
    private readonly resultRepository: Repository<Result>,

    @InjectRepository(Exam)
    private readonly examRepository: Repository<Exam>,

    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,

    @InjectRepository(Student)
    private readonly studentRepository: Repository<Student>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // // Create a new result
  // async create(
  //   createResultDto: CreateResultDto,
  //   userId: string,
  // ): Promise<string> {
  //   const { examId, assignmentId, studentId, score } = createResultDto;

  //   // Fetch Exam and Assignment (optional)
  //   const exam = examId
  //     ? await this.examRepository.findOne({ where: { id: examId } })
  //     : null;
  //   const assignment = assignmentId
  //     ? await this.assignmentRepository.findOne({ where: { id: assignmentId } })
  //     : null;

  //   // Fetch Student
  //   const student = await this.studentRepository.findOne({
  //     where: { id: studentId },
  //   });
  //   if (!student) {
  //     throw new NotFoundException('Student not found');
  //   }

  //   // Fetch User (creator)
  //   const createdByUser = await this.userRepository.findOne({
  //     where: { id: userId },
  //   });
  //   if (!createdByUser) {
  //     throw new NotFoundException('User not found');
  //   }

  //   // Create new Result instance
  //   const result = this.resultRepository.create({
  //     score,
  //     exam,
  //     assignment,
  //     student,
  //     createdBy: createdByUser,
  //     updatedBy: undefined, // Use undefined instead of null
  //   } as DeepPartial<Result>);

  //   // Save to the database
  //   await this.resultRepository.save(result);

  //   return 'Result created successfully';
  // }

  // // Update an existing result
  // async update(id: string, updateResultDto: UpdateResultDto): Promise<Result> {
  //   const result = await this.resultRepository.findOne({
  //     where: { id },
  //   });
  //   if (!result) {
  //     throw new NotFoundException('Result not found');
  //   }

  //   // Update result fields
  //   if (updateResultDto.score) result.score = updateResultDto.score;
  //   if (updateResultDto.examId) {
  //     const exam = await this.examRepository.findOne({
  //       where: { id: updateResultDto.examId },
  //     });
  //     if (exam) result.exam = exam;
  //   }

  //   if (updateResultDto.assignmentId) {
  //     const assignment = await this.assignmentRepository.findOne({
  //       where: { id: updateResultDto.assignmentId },
  //     });
  //     if (assignment) result.assignment = assignment;
  //   }

  //   if (updateResultDto.studentId) {
  //     const student = await this.studentRepository.findOne({
  //       where: { id: updateResultDto.studentId },
  //     });
  //     if (student) result.student = student;
  //   }

  //   if (updateResultDto.updatedById) {
  //     const updatedBy = await this.userRepository.findOne({
  //       where: { id: updateResultDto.updatedById },
  //     });
  //     if (updatedBy) result.updatedBy = updatedBy;
  //   }

  //   return this.resultRepository.save(result);
  // }

  // // Delete a result (soft delete)
  // async delete(id: string): Promise<void> {
  //   const result = await this.resultRepository.findOne({
  //     where: { id },
  //   });
  //   if (!result) {
  //     throw new NotFoundException('Result not found');
  //   }

  //   result.deletedAt = new Date(); // Soft delete timestamp
  //   await this.resultRepository.save(result);
  // }

  // // Fetch all results with optional pagination
  // async findAll(page = 1, limit = 10): Promise<Result[]> {
  //   return this.resultRepository.find({
  //     skip: (page - 1) * limit,
  //     take: limit,
  //     relations: ['exam', 'assignment', 'student'],
  //   });
  // }

  // // Fetch a result by ID
  // async findOne(id: string): Promise<Result> {
  //   const result = await this.resultRepository.findOne({
  //     where: { id },
  //     relations: ['exam', 'assignment', 'student'],
  //   });
  //   if (!result) {
  //     throw new NotFoundException('Result not found');
  //   }
  //   return result;
  // }
}
