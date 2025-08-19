import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Put,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  Request,
} from '@nestjs/common';
import { UserService } from './user.service';
import { JwtService } from '@nestjs/jwt';
import { Response as ExpressResponse } from 'express';
import * as bcrypt from 'bcrypt';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UpdateUserDto } from './dto/update-user.dto';
import { OtpService } from 'src/otp/otp.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { createReadStream, existsSync } from 'fs';
import * as path from 'path';
import { lookup } from 'mime-types';
import { FileService } from '../common/file.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth/jwt-auth.guard';
import { Role } from 'src/auth/enums/role.enum';
import { Roles } from 'src/auth/decorator/roles.decorators';
import { RolesGuard } from 'src/guards/roles/roles.guard';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Public } from 'src/auth/decorator/public.decorator';
import { CreateUserDto } from './dto/create-user.dto';

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly otpService: OtpService,
    private readonly fileService: FileService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  @Post('create')
  async createUser(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }
  @Get()
  async getUsers() {
    return await this.userService.findAll();
  }

  // @Put('change-password')
  // @ApiOperation({ summary: 'Change Password' })
  // async changePassword(
  //   @Body('email') email: string,
  //   @Body('oldPassword') oldPassword: string,
  //   @Body('newPassword') newPassword: string,
  //   @Request() req: any,
  // ) {
  //   if (!newPassword) {
  //     throw new BadRequestException('New password is required');
  //   }

  //   const user = await this.userRepository.findOne({
  //     where: { id: req.user.id },
  //   });

  //   if (!user) {
  //     throw new BadRequestException('User not found');
  //   }

  //   const isOldPasswordValid = await bcrypt.compare(oldPassword, user.password);
  //   if (!isOldPasswordValid) {
  //     throw new BadRequestException('Old password is incorrect');
  //   }

  //   const hashedNewPassword = await bcrypt.hash(newPassword, 12);

  //   user.password = hashedNewPassword;
  //   await this.userRepository.save(user);

  //   return { message: 'Password updated successfully' };
  // }

  // @Public()
  // @Put('reset-password')
  // @ApiOperation({ summary: 'Reset Password' })
  // async resetPassword(
  //   @Body('email') email: string,
  //   @Body('newPassword') newPassword: string,
  // ) {
  //   const hashedPassword = await bcrypt.hash(newPassword, 12);

  //   return { message: 'Password reset successfully' };
  // }

  // @Post('upload')
  // @ApiOperation({ summary: 'Upload user photo' })
  // @UseInterceptors(FileInterceptor('file'))
  // async uploadFile(
  //   @UploadedFile() file: Express.Multer.File,
  //   @Body('id') id: string,
  // ) {
  //   if (!file) {
  //     throw new BadRequestException('No file uploaded');
  //   }

  //   try {
  //     const user = await this.userService.findOne(id);
  //     if (!user) {
  //       throw new NotFoundException('User not found');
  //     }

  //     const filePath = this.fileService.saveFile(file, 'user-images');

  //     if (!filePath) {
  //       throw new BadRequestException('Failed to save file');
  //     }

  //     if (!path) {
  //       throw new InternalServerErrorException('Path module is not available');
  //     }

  //     const fileName = path.basename(filePath);

  //     const updatedUser = await this.userService.update(user.id, {
  //       user_image: fileName,
  //     });

  //     return updatedUser;
  //   } catch (error) {
  //     if (
  //       error instanceof NotFoundException ||
  //       error instanceof BadRequestException
  //     ) {
  //       throw error;
  //     }
  //     throw new BadRequestException('Failed to upload file');
  //   }
  // }

  // @Get('image/:filename')
  // @ApiOperation({ summary: 'Get user photo' })
  // getPhoto(
  //   @Param('filename') filename: string,
  //   @Res() response: ExpressResponse,
  // ) {
  //   const filePath = path.join(
  //     __dirname,
  //     `../../uploads/user-images/${filename}`,
  //   );

  //   if (!existsSync(filePath)) {
  //     throw new NotFoundException('File not found');
  //   }

  //   const mimeType = lookup(filePath);
  //   response.setHeader('Content-Type', mimeType || 'application/octet-stream');
  //   response.setHeader('Content-Disposition', `inline; filename=${filename}`);

  //   createReadStream(filePath).pipe(response);
  // }

  // @Get()
  // @ApiOperation({ summary: 'Get all users' })
  // async getAllUsers() {
  //   const users = await this.userService.findAll();

  //   if (!users || users.length === 0) {
  //     throw new NotFoundException('No users found');
  //   }

  //   return users;
  // }

  // @UseGuards(JwtAuthGuard)
  // @Get('profile')
  // @ApiOperation({ summary: 'Get user profile along with photo URL' })
  // async getProfile(@Request() req: any): Promise<any> {
  //   const userId = req.user.id;
  //   const userProfile = await this.userService.findOne(userId);

  //   if (!userProfile) {
  //     throw new NotFoundException('User not found');
  //   }

  //   const baseUrl = `${req.protocol}://${req.get('host')}`;
  //   const user_image = userProfile.user_image
  //     ? `${baseUrl}/uploads/user-images/${userProfile.user_image}`
  //     : null;

  //   return {
  //     ...userProfile,
  //     user_image,
  //   };
  // }
  // @Put('profile')
  // @UseGuards(JwtAuthGuard)
  // @UseInterceptors(
  //   FileInterceptor('file', {
  //     fileFilter: (req, file, callback) => {
  //       if (!file || !file.originalname) {
  //         return callback(
  //           new BadRequestException('Invalid file uploaded!'),
  //           false,
  //         );
  //       }

  //       const filetypes = /jpeg|jpg|png|gif/;
  //       const extension = file.originalname.includes('.')
  //         ? file.originalname.split('.').pop()?.toLowerCase()
  //         : '';

  //       const isValid =
  //         extension &&
  //         filetypes.test(file.mimetype) &&
  //         filetypes.test(extension);

  //       if (isValid) {
  //         callback(null, true);
  //       } else {
  //         callback(
  //           new BadRequestException(
  //             'Only image files (jpeg, jpg, png, gif) are allowed!',
  //           ),
  //           false,
  //         );
  //       }
  //     },
  //   }),
  // )
  // async updateProfile(
  //   @Request() req: any,
  //   @Body() updateUserDto: UpdateUserDto,
  //   @UploadedFile() file: Express.Multer.File,
  // ) {
  //   const userId = req.user.id;

  //   const user = await this.userService.findOne(userId);

  //   if (!user) {
  //     throw new NotFoundException('User not found');
  //   }

  //   if (file) {
  //     const filePath = this.fileService.saveFile(file, 'user-images');
  //     if (!filePath) {
  //       throw new BadRequestException('Failed to save profile picture');
  //     }

  //     const fileName = path.basename(filePath);
  //     updateUserDto.user_image = fileName;
  //   }

  //   await this.userService.update(userId, updateUserDto);

  //   return {
  //     message: 'Profile updated successfully',
  //   };
  // }

  // @Put('profile/:userId')
  // @UseGuards(JwtAuthGuard)
  // @UseInterceptors(FileInterceptor('file'))
  // @ApiOperation({ summary: 'Update user profile including profile picture' })
  // async updateUserProfile(
  //   @Param('userId') userId: string,
  //   @Body() updateUserDto: UpdateUserDto,
  //   @UploadedFile() file: Express.Multer.File,
  // ) {
  //   const user = await this.userService.findOne(userId);

  //   if (!user) {
  //     throw new NotFoundException('User not found');
  //   }

  //   if (file) {
  //     const filePath = this.fileService.saveFile(file, 'user-images');
  //     if (!filePath) {
  //       throw new BadRequestException('Failed to save profile picture');
  //     }

  //     const fileName = path.basename(filePath);
  //     updateUserDto.user_image = fileName;
  //   }

  //   await this.userService.update(userId, updateUserDto);

  //   return {
  //     message: 'Profile updated successfully',
  //   };
  // }

  // @Roles(Role.ADMIN)
  // @UseGuards(RolesGuard)
  // @UseGuards(JwtAuthGuard)
  // @Put('soft-delete/:id')
  // async softDelete(@Param('id') id: string): Promise<{ message: string }> {
  //   await this.userService.softDelete(id);
  //   return { message: 'Tool successfully soft-deleted' };
  // }

  // @Put('update-passwords')
  // async updateAllPasswords(
  //   @Body('newPassword') newPassword: string,
  // ): Promise<{ message: string }> {
  //   if (!newPassword) {
  //     throw new Error('New password is required');
  //   }

  //   await this.userService.updatePasswords(newPassword);
  //   return { message: 'Passwords updated successfully for all users' };
  // }
}
