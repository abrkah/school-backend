import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttendanceService } from './attendance.service';
import { AttendanceController } from './attendance.controller';
import { Attendance } from './entities/attendance.entity';
import { Student } from 'src/student/entities/student.entity';
import { Teacher } from 'src/teacher/entities/teacher.entity';
import { Class } from 'src/class/entities/class.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { LessonModule } from 'src/lesson/lesson.module';
import { Lesson } from 'src/lesson/entities/lesson.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Attendance,
      Student,
      Teacher,
      Class,
      Admin,
      Lesson,
    ]),
    LessonModule, 
  ],
  providers: [AttendanceService],
  controllers: [AttendanceController],
})
export class AttendanceModule {}
