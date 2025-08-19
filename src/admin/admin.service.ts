// src/admin/admin.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { Parent } from 'src/parent/entities/parent.entity';
import { Class } from 'src/class/entities/class.entity';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class AdminService {
  constructor() // @InjectRepository(Admin)
  // private readonly adminRepository: Repository<Admin>,
  // @InjectRepository(Parent)
  // private readonly parentRepository: Repository<Parent>,
  // @InjectRepository(Class)
  // private readonly classRepository: Repository<Class>,
  // @InjectRepository(User)
  // private readonly userRepository: Repository<User>,
  {}

  // // Create a new admin
  // async create(createAdminDto: CreateAdminDto): Promise<Admin> {
  //   const { parentId, classId, userId } = createAdminDto;

  //   // Check if the parent, class, and user exist
  //   const parent = await this.parentRepository.findOne({
  //     where: { id: parentId },
  //   });
  //   if (!parent)
  //     throw new NotFoundException(`Parent with ID ${parentId} not found`);

  //   const classEntity = await this.classRepository.findOne({
  //     where: { id: classId },
  //   });
  //   if (!classEntity)
  //     throw new NotFoundException(`Class with ID ${classId} not found`);

  //   const user = await this.userRepository.findOne({ where: { id: userId } });
  //   if (!user) throw new NotFoundException(`User with ID ${userId} not found`);

  //   const admin = this.adminRepository.create({
  //     ...createAdminDto,
  //     parent,
  //     class: classEntity,
  //     user,
  //   });

  //   return this.adminRepository.save(admin);
  // }

  // // Get all admins
  // async findAll(): Promise<Admin[]> {
  //   return this.adminRepository.find({
  //     relations: ['parent', 'class', 'user', 'attendances'],
  //   });
  // }

  // // Get admin by ID
  // async findOne(id: string): Promise<Admin> {
  //   const admin = await this.adminRepository.findOne({
  //     where: { id },
  //     relations: ['parent', 'class', 'user', 'attendances'],
  //   });
  //   if (!admin) throw new NotFoundException(`Admin with ID ${id} not found`);
  //   return admin;
  // }

  // // Update an existing admin
  // async update(id: string, updateAdminDto: UpdateAdminDto): Promise<Admin> {
  //   const admin = await this.findOne(id);

  //   // Check for the associated entities (if they are being updated)
  //   if (updateAdminDto.parentId) {
  //     const parent = await this.parentRepository.findOne({
  //       where: { id: updateAdminDto.parentId },
  //     });
  //     if (parent) admin.parent = parent;
  //   }

  //   if (updateAdminDto.classId) {
  //     const classEntity = await this.classRepository.findOne({
  //       where: { id: updateAdminDto.classId },
  //     });
  //     if (classEntity) admin.class = classEntity;
  //   }

  //   if (updateAdminDto.userId) {
  //     const user = await this.userRepository.findOne({
  //       where: { id: updateAdminDto.userId },
  //     });
  //     if (user) admin.user = user;
  //   }

  //   // Update the other fields directly
  //   Object.assign(admin, updateAdminDto);

  //   return this.adminRepository.save(admin);
  // }

  // // Delete an admin
  // async remove(id: string): Promise<void> {
  //   const admin = await this.findOne(id);
  //   await this.adminRepository.softRemove(admin);
  // }
}
