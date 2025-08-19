// src/result/result.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Result } from './entities/result.entity';
import { ResultService } from './result.service';
import { ResultController } from './result.controller';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Student } from 'src/student/entities/student.entity';
import { User } from 'src/user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Result, Exam, Assignment, Student, User]),
  ],
  providers: [ResultService],
  controllers: [ResultController],
})
export class ResultModule {}
