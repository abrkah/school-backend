import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassService } from './class.service';
import { ClassController } from './class.controller';
import { Class } from './entities/class.entity';
import { Grade } from 'src/grade/entities/grade.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Student } from 'src/student/entities/student.entity';
import { Lesson } from 'src/lesson/entities/lesson.entity';
import { Exam } from 'src/exam/entities/exam.entity';
import { Assignment } from 'src/assignment/entities/assignment.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Announcement } from 'src/announcement/entities/announcement.entity';
import { Admin } from 'src/admin/entities/admin.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Class,
      Grade,
      Teacher,
      Student,
      Lesson,
      Exam,
      Assignment,
      Attendance,
      Announcement,
      Admin,
    ]),
  ],
  providers: [ClassService],
  controllers: [ClassController],
})
export class ClassModule {}
