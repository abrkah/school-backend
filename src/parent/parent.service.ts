import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Parent } from './entities/parent.entity';
import { CreateParentDto } from './dto/create-parent.dto';
import { Role } from 'src/role/entities/role.entity'; // Assuming you have a Role entity

@Injectable()
export class ParentService {
  constructor(
    @InjectRepository(Parent)
    private readonly parentRepository: Repository<Parent>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>, // Assuming you need to fetch the role
  ) {}

  async create(createParentDto: CreateParentDto): Promise<Parent> {
    // Find the role by roleId if provided in the DTO
    if (createParentDto.roleId) {
      const role = await this.roleRepository.findOneBy({
        id: createParentDto.roleId,
      });
      if (role) {
        // Create the parent entity using the DTO directly
        const parent = this.parentRepository.create({
          ...createParentDto, // Spread the DTO directly to assign the fields
          role, // Assign the role to the parent
        });

        // Save and return the parent entity
        return this.parentRepository.save(parent);
      }
    }

    // If no role is provided, create the parent without the role field
    const parent = this.parentRepository.create(createParentDto);

    // Save and return the parent entity
    return this.parentRepository.save(parent);
  }

  // async update(id: string, updateParentDto: UpdateParentDto): Promise<Parent> {
  //   const parent = await this.parentRepository.findOne({
  //     where: { id },
  //     relations: ['students', 'admins', 'user'],
  //   });

  //   if (!parent) {
  //     throw new Error('Parent not found');
  //   }

  //   // Update relations if IDs are provided
  //   if (updateParentDto.userId) {
  //     const user = await this.userRepository.findOne({
  //       where: { id: updateParentDto.userId },
  //     });
  //     if (user) {
  //       parent.user = user;
  //     } else {
  //       // Handle the case where user is null, if necessary
  //       throw new Error('User not found');
  //     }
  //   }

  //   if (updateParentDto.studentIds) {
  //     const students = await this.studentRepository.findByIds(
  //       updateParentDto.studentIds,
  //     );
  //     parent.students = students;
  //   }

  //   if (updateParentDto.adminIds) {
  //     const admins = await this.adminRepository.findByIds(
  //       updateParentDto.adminIds,
  //     );
  //     parent.admins = admins;
  //   }

  //   return this.parentRepository.save(parent);
  // }
}
