import { IsEmail, IsNumber, IsString } from "class-validator";

export class CreateOtpDto {
    @IsString()
    id: string;

    @IsEmail()
    email: string;

    @IsNumber()
    otp: number;
}
