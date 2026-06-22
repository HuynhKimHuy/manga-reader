import { IsEmail, IsNotEmpty, Length } from "class-validator";

export class RegisterUsersDto {
    @IsNotEmpty()
    username!: string;

    @Length(6, 20)
    password!: string;

    @IsEmail()
    email!: string;
}