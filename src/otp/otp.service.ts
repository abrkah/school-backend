import { Injectable, BadRequestException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, MoreThan, Repository } from 'typeorm';
import { User } from '../user/entities/user.entity';
import { Otp } from './entities/otp.entity';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';
import * as nodemailer from 'nodemailer';

@Injectable()
export class OtpService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Otp)
    private readonly otpRepository: Repository<Otp>,
  ) {}

  onModuleInit() {
    this.scheduleOtpCleanup();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

 private async wasOtpRequestedRecently(email: string): Promise<boolean> {
  const recentOtp = await this.otpRepository.findOne({
    where: { email, createdAt: MoreThan(new Date(Date.now() - 5 * 60 * 1000)) },
    order: { createdAt: 'DESC' },
  });

  return !!recentOtp;
}

async generateAndSendOtp(email: string): Promise<void> {
  const user = await this.findByEmail(email);

  if (!user) {
    throw new BadRequestException('User not found');
  }

  if (await this.wasOtpRequestedRecently(email)) {
    throw new BadRequestException('You can request OTP only once every 5 minutes');
  }

  await this.deleteExistingOtp(email);

  const otp = crypto.randomInt(10000, 99999);
  const createdAt = new Date(Date.now())
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  const otpEntry = this.otpRepository.create({ email, otp, expiresAt, createdAt });
  await this.otpRepository.save(otpEntry);

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'OTP for IMS',
    html: `
  <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
    <h2 style="color: #007bff;">Password Reset Request</h2>
    <p style="font-size: 16px; line-height: 1.5;">
      Please use the OTP code below to reset your password:
    </p>
    <div style="margin: 20px 0; padding: 10px; background-color: #f8f9fa; border-radius: 10px; text-align: center;">
      <h1 style="font-size: 36px; color: #333; margin: 0;"><strong>${otp}</strong></h1>
    </div>
    <p style="font-size: 14px; color: #555;">
      This OTP code will expire in 30 minutes.
    </p>
    <a href="${process.env.PASSWORD_CHANGE_URL}" style="display: inline-block; padding: 12px 25px; margin-top: 20px; font-size: 16px; color: #fff; background-color: #007bff; text-decoration: none; border-radius: 5px; text-align: center;">
      Change Password
    </a>
    <p style="font-size: 12px; color: #777; margin-top: 20px;">
      If you didn't request a password reset, please ignore this email.
    </p>
  </div>`,
  };
  transporter.sendMail(mailOptions);
}

async verifyOtp(email: string, otp: number): Promise<boolean> {
  const storedOtp = await this.otpRepository.findOne({
    where: { email, otp },
  });

  if (!storedOtp || storedOtp.expiresAt < new Date()) {
    return false;
  }

  await this.otpRepository.delete({ id: storedOtp.id });
  return true;
}

async resetPassword(
  email: string,
  otp: number,
  newPassword: string,
): Promise<void> {
  const isOtpValid = await this.verifyOtp(email, otp);

  if (!isOtpValid) {
    throw new BadRequestException('Invalid or expired OTP');
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);
  const user = await this.findByEmail(email);

  if (!user) {
    throw new BadRequestException('User not found');
  }

  user.password = hashedPassword;
  await this.userRepository.save(user);
}

private async deleteExistingOtp(email: string): Promise<void> {
  await this.otpRepository.delete({ email });
}

private scheduleOtpCleanup() {
  setInterval(
    async () => {
      const result = await this.otpRepository.delete({
        expiresAt: LessThan(new Date()),
      });
    },
    10 * 60 * 1000,
  );
}
}