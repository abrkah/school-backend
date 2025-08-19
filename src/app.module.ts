import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TeacherModule } from './teacher/teacher.module';
import { StudentModule } from './student/student.module';
import { ParentModule } from './parent/parent.module';
import { SubjectModule } from './subject/subject.module';
import { ClassModule } from './class/class.module';
import { AssignmentModule } from './assignment/assignment.module';
import { ExamModule } from './exam/exam.module';
import { ResultModule } from './result/result.module';
import { AttendanceModule } from './attendance/attendance.module';
import { AnnouncementModule } from './announcement/announcement.module';
import { EventModule } from './event/event.module';
import { MessageModule } from './message/message.module';
import { LessonModule } from './lesson/lesson.module';
import { ScheduleModule } from './schedule/schedule.module';
import { GradeModule } from './grade/grade.module';
import { AdminModule } from './admin/admin.module';
import { PeriodModule } from './period/period.module';
import { getTypeOrmConfig } from './typeorm.config'; // Make sure to import the function
import { RoleModule } from './role/role.module';
import { UserModule } from './user/user.module';
import { DepartmentModule } from './department/department.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getTypeOrmConfig(configService),
    }),
    RoleModule,
    TeacherModule,
    StudentModule,
    ParentModule,
    SubjectModule,
    ClassModule,
    AssignmentModule,
    ExamModule,
    AttendanceModule,
    AnnouncementModule,
    EventModule,
    MessageModule,
    LessonModule,
    ScheduleModule, // Ensure you have the proper setup for ScheduleModule
    GradeModule,
    AdminModule,
    PeriodModule,
    ResultModule,
    UserModule,
    DepartmentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
