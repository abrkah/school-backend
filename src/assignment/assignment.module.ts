// src/assignment/assignment.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssignmentService } from './assignment.service';
import { AssignmentController } from './assignment.controller';
import { Assignment } from './entities/assignment.entity'; 
import { Class } from 'src/class/entities/class.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Subject } from 'src/subject/entities/subject.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Assignment, Class, Lesson, Teacher, Subject])],
  controllers: [AssignmentController],
  providers: [AssignmentService],
})
export class AssignmentModule {}
