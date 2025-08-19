import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { Role } from 'src/role/entities/role.entity';
import * as nodemailer from 'nodemailer';
import * as crypto from 'crypto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  private generatePassword(length: number): string {
    return crypto.randomBytes(length).toString('base64').slice(0, length);
  }
  async create(userDto: CreateUserDto): Promise<string> {
    const roleId = await this.roleRepository.findOne({
      where: { id: userDto.role },
    });

    if (!roleId) {
      throw new Error('Role not found');
    }

    const generatedPassword = this.generatePassword(8);

    const hashedPassword = await bcrypt.hash(generatedPassword, 12);

    const user = this.userRepository.create({
      ...userDto,
      password: hashedPassword,
      role: roleId,
    });

    const savedUser = await this.userRepository.save(user);
    await this.sendPasswordEmail(
      userDto.email,
      generatedPassword,
      userDto.name,
    );

    return 'User created successfully';
  }
  async findAll(): Promise<User[]> {
    return await this.userRepository.find({
      relations: ['student'], // Fetch the related student data
    });
 // Fetch all users using the repository
  }
  async sendPasswordEmail(email: string, password: string, name: string) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    //   const mailOptions = {
    //     from: process.env.EMAIL_USER,
    //     to: email,
    //     subject: 'Your IMS Account Password',
    //     html: `
    //       <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
    //         <h1 style="color: #007bff;">Selam, ${name}!</h1>
    //         <p style="font-size: 16px; line-height: 1.5;">
    //           Your Inventory Management System (IMS) account has been created. Please use the following password to log in:
    //         </p>
    //         <div style="margin: 20px 0; padding: 10px; background-color: #f8f9fa; border-radius: 10px; text-align: center;">
    //           <p style="font-size: 20px; font-weight: bold; color: #333; margin: 0;">${password}</p>
    //         </div>
    //         <p style="font-size: 14px; color: #555;">
    //           Please login using the link below and update your password for better security.
    //         </p>
    //         <p>
    //           <a href="${process.env.FRONT_BASE_URL}login"
    //              style="display: inline-block; padding: 12px 25px; font-size: 16px; color: #fff; background-color: #28a745; text-decoration: none; border-radius: 5px; text-align: center;">
    //             Login
    //           </a>
    //         </p>
    //       </div>
    //     `,
    //   };

    //   try {
    //     await transporter.sendMail(mailOptions);
    //   } catch (error) {
    //     throw new BadRequestException('Error sending email', error);
    //   }
    // }
    // async findOne(id: string): Promise<User | null> {
    //   return this.userRepository.findOne({
    //     where: { id, is_delated: false },
    //     select: ['id', 'first_name', 'email', 'user_image', 'role'],
    //     relations: ['role'],
    //   });
    // }

    // async findAll(): Promise<User[]> {
    //   return this.userRepository
    //     .createQueryBuilder('user')
    //     .leftJoinAndSelect('user.role', 'role')
    //     .leftJoinAndSelect('role.permissions', 'permissions')
    //     .where('user.isDeleted = :isDeleted', { isDeleted: false })
    //     .select([
    //       'user.id',
    //       'user.name',
    //       'user.email',
    //       'user.user_image',
    //       'role.name',
    //       'role.id',
    //       'permissions.permission',
    //     ])
    //     .getMany();
    // }

    // async findByEmail(email: string): Promise<User | null> {
    //   return this.userRepository.findOne({ where: { email } });
    // }

    // async updateByEmail(
    //   email: string,
    //   updateUserDto: Partial<UpdateUserDto>,
    // ): Promise<User> {
    //   const user = await this.userRepository.findOne({ where: { email } });

    //   if (!user) {
    //     throw new NotFoundException('User not found');
    //   }

    //   const savedUser = await this.userRepository.save(user);

    //   return savedUser;
    // }

    // async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    //   const user = await this.userRepository.findOne({ where: { id } });
    //   if (!user) {
    //     throw new NotFoundException('User not found');
    //   }
    //   Object.assign(user, updateUserDto);
    //   return this.userRepository.save(user);
    // }

    // async softDelete(id: string): Promise<User> {
    //   const user = await this.userRepository.findOne({
    //     where: { id, is_delated: false },
    //   });
    //   if (!user) {
    //     throw new NotFoundException(
    //       `Tool with id ${id} not found or already deleted`,
    //     );
    //   }
    //   user.is_delated = true;
    //   return this.userRepository.save(user);
    // }

    // async updatePasswords(newPassword: string): Promise<void> {
    //   const hashedPassword = await bcrypt.hash(newPassword, 10);

    //   await this.userRepository.update({}, { password: hashedPassword });
    // }
  }
}
