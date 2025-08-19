import {
  Controller,
  Get,
  Param,
  Query,
  Req,
  Res,
  UseGuards,
  Post,
  Body,
  BadRequestException,
  Put,
  HttpCode,
  HttpStatus,
  NotFoundException,
  UnauthorizedException,
  Request,
} from '@nestjs/common';
import { GoogleAuthGuard } from '../guards/google.guard';
import { Response as ExpressResponse } from 'express';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { ApiTags } from '@nestjs/swagger';
import { UserService } from '../user/user.service';
import { Roles } from './decorator/roles.decorators';
import { Role } from './enums/role.enum';
import { AuthGuard } from '@nestjs/passport';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { User } from 'src/user/entities/user.entity';
import { LocalAuthGuard } from 'src/guards/local-auth/local-auth.guard';
import { Public } from './decorator/public.decorator';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  // @Public()
  // @Get('google')
  // @UseGuards(GoogleAuthGuard)
  // async googleLogin() {
  //   console.log('from google.com');
  //   return 'from google.com';
  // }

  // @Roles(Role.ADMIN, Role.EDITOR)
  // @Get('roletest')
  // async roleTest() {
  //   return 'Role Test';
  // }

  // @Get('google/callback')
  // @UseGuards(GoogleAuthGuard)
  // async googleCallback(@Query('email') email: string, @Res() res: Response) {
  //   let existingUser = await this.authService.findUserByEmail(email);

  //   if (!existingUser) {
  //     throw new NotFoundException('User not found');
  //   }

  //   const jwtToken = this.authService.createJwtToken(existingUser);

  //   res.redirect(`https://ims.ienetworks.co`);
  // }

  // @HttpCode(HttpStatus.OK)
  // @Public()
  // @UseGuards(LocalAuthGuard)
  // @Post('login')
  // async login(@Request() req: any) {
  //   const user = await this.userService.findOne(req.user.id);

  //   if (!user) {
  //     throw new UnauthorizedException('User account is inactive or deleted');
  //   }

  //   const token = this.authService.login(user.id);
  //   return { id: user.id, token };
  // }

  // @Public()
  // @Post('signup')
  // async create(@Body() createUserDto: CreateUserDto): Promise<string> {
  //   return this.userService.create(createUserDto);
  // }

  // @Get('admin')
  // @Roles(Role.ADMIN)
  // async getAdmin(@Req() req: Request) {
  //   return 'Admin';
  // }
  // @Post('logout')
  // @HttpCode(200)
  // async logout(@Res({ passthrough: true }) response: ExpressResponse) {
  //   response.clearCookie('jwt');
  //   response.setHeader('Cache-Control', 'no-store');
  //   return { message: 'Logout successful' };
  // }
}
