import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User } from './entities/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { OtpModule } from 'src/otp/otp.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileService } from 'src/common/file.service';
import { AuthService } from 'src/auth/auth.service';
import { Role } from 'src/role/entities/role.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role]),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRE_IN as string },
    }),
    OtpModule,
  ],
  providers: [UserService, FileService, AuthService],
  controllers: [UserController],
  exports: [UserService],
})
export class UserModule {}
