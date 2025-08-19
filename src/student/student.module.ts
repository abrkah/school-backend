import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { Class } from 'src/class/entities/class.entity';
import { Parent } from 'src/parent/entities/parent.entity';
import { Grade } from 'src/grade/entities/grade.entity';
import { Subject } from 'src/subject/entities/subject.entity';
import { Result } from 'src/result/entities/result.entity';
import { Attendance } from 'src/attendance/entities/attendance.entity';
import { User } from 'src/user/entities/user.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Student,
      Parent,
      Class,
      Grade,
      Subject,
      Result,
      Attendance,
      User,
    ]),
  ],
  controllers: [StudentController],
  providers: [StudentService],
})
export class StudentModule {}
