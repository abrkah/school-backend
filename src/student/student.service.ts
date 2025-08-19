import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { Parent } from 'src/parent/entities/parent.entity';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,

    @InjectRepository(Parent)
    private parentRepository: Repository<Parent>,
  ) {}

  // Create a new student and a parent at the same time
  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    const { parentData, ...studentData } = createStudentDto;

    // Create and save the parent first
    const parent = this.parentRepository.create(parentData);
    const savedParent = await this.parentRepository.save(parent);

    // Now, create the student entity with the saved parent
    const student = this.studentRepository.create({
      ...studentData,
      parent: savedParent, // Assign the saved parent to the student
    });

    // Save the student and return the result
    return await this.studentRepository.save(student);
  }


  // Get a student by ID
  async findOne(id: string): Promise<Student> {
    const student = await this.studentRepository.findOne({
      where: { id },
      relations: ['parent', 'class', 'grade'], // Include related entities
    });

    if (!student) {
      throw new Error('Student not found');
    }

    return student;
  }

  // // Update an existing student with related entities
  // async update(
  //   id: string,
  //   updateStudentDto: UpdateStudentDto,
  // ): Promise<Student> {
  //   const { parentId, classId, gradeId, ...studentData } = updateStudentDto;

  //   // Fetch the student entity by ID
  //   const student = await this.studentRepository.findOne({
  //     where: { id },
  //     relations: ['parent', 'class', 'grade'], // Specify relations if necessary
  //   });

  //   if (!student) {
  //     throw new Error('Student not found');
  //   }

  //   // Fetch related entities by ID or keep existing ones if not provided
  //   const parent = parentId
  //     ? await this.parentRepository.findOne({ where: { id: parentId } })
  //     : student.parent;
  //   const classEntity = classId
  //     ? await this.classRepository.findOne({ where: { id: classId } })
  //     : student.class;
  //   const grade = gradeId
  //     ? await this.gradeRepository.findOne({ where: { id: gradeId } })
  //     : student.grade;

  //   if (!parent || !classEntity || !grade) {
  //     throw new Error('One or more related entities not found');
  //   }

  //   // Update student with new data and related entities
  //   Object.assign(student, studentData, { parent, class: classEntity, grade });

  //   // Save the updated student
  //   return await this.studentRepository.save(student);
  // }

  // // Delete a student by ID
  // async remove(id: string): Promise<void> {
  //   const student = await this.studentRepository.findOne({ where: { id } });
  //   if (!student) {
  //     throw new Error('Student not found');
  //   }
  //   await this.studentRepository.remove(student);
  // }

  // // List all students with their related entities
  // async findAll(): Promise<Student[]> {
  //   return await this.studentRepository.find({
  //     relations: ['parent', 'class', 'grade'], // Including related entities
  //   });
  // }

  // // Find a student by user ID (if you have such a field)
  // async findByUserId(userId: string): Promise<Student | null> {
  //   return await this.studentRepository.findOne({
  //     where: { userId },
  //     relations: ['parent', 'class', 'grade'],
  //   });
  // }
}
