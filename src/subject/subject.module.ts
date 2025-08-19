import { Module } from '@nestjs/common';
import { SubjectService } from './subject.service';
import { SubjectController } from './subject.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subject } from './entities/subject.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Grade } from 'src/grade/entities/grade.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Subject, Teacher, Exam, Assignment, Lesson,Grade]),
  ],
  controllers: [SubjectController],
  providers: [SubjectService],
})
export class SubjectModule {}
