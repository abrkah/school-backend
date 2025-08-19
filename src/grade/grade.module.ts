import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GradeService } from './grade.service';
import { GradeController } from './grade.controller';
import { Grade } from './entities/grade.entity'; // Import Grade entity
import { Class } from 'src/class/entities/class.entity';
import { Student } from 'src/student/entities/student.entity';
import { Subject } from 'rxjs';

@Module({
  imports: [TypeOrmModule.forFeature([Grade,Class,Student,Subject])], // Import Grade repository here
  controllers: [GradeController],
  providers: [GradeService],
})
export class GradeModule {}
