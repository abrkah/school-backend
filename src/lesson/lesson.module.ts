import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LessonService } from './lesson.service';
import { Lesson } from './entities/lesson.entity';
import { Class } from 'src/class/entities/class.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { ClassModule } from 'src/class/class.module'; // Import ClassModule

@Module({
  imports: [
    TypeOrmModule.forFeature([Lesson, Class, Teacher, Subject]),
    ClassModule, // Ensure ClassModule is imported
  ],
  providers: [LessonService],
  exports: [LessonService],
})
export class LessonModule {}
