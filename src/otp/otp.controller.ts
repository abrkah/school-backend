import {
  Controller,
  Post,
  Body,
  BadRequestException,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { OtpService } from './otp.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller()
@ApiTags('OTP')
export class OtpController {
  constructor(private readonly otpService: OtpService) {}

  @Post('request-otp')
  @ApiOperation({ summary: 'Request OTP to reset password' })
  @UsePipes(new ValidationPipe({ transform: true }))
  async requestOtp(@Body('email') email: string) {
    await this.otpService.generateAndSendOtp(email);
    return { message: 'OTP sent to email' };
  }

  @Post('verify-otp')
  @ApiOperation({ summary: 'Verify entered OTP is correct' })
  @UsePipes(new ValidationPipe({ transform: true }))
  async verifyOtp(@Body('email') email: string, @Body('otp') otp: number) {
    const isValid = await this.otpService.verifyOtp(email, otp);

    if (!isValid) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    return { message: 'OTP verified successfully' };
  }
}
