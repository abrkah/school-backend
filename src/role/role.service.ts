import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Role } from './entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    const role = this.roleRepository.create(createRoleDto);
    return await this.roleRepository.save(role);
  }

  async findAll(): Promise<Role[]> {
    return await this.roleRepository.find(); // Retrieve all roles
  }

  //   findOne(id: number) {
  //     return `This action returns a #${id} role`;
  //   }

  //   update(id: number, updateRoleDto: UpdateRoleDto) {
  //     return `This action updates a #${id} role`;
  //   }

  //   remove(id: number) {
  //     return `This action removes a #${id} role`;
  //   }
}
