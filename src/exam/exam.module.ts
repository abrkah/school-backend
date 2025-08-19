import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExamService } from './exam.service';
import { Exam } from './entities/exam.entity';
import { LessonModule } from 'src/lesson/lesson.module'; // Import the LessonModule
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Class } from 'src/class/entities/class.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Subject } from 'src/subject/entities/subject.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Exam, Lesson, Class, Teacher, Subject]),
    LessonModule, // Make sure the LessonModule is imported here
  ],
  providers: [ExamService],
})
export class ExamModule {}
