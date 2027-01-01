import { IsByteLength, IsEmail, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @IsByteLength(0, 72) // sem isto, senha de 72 bytes + sufixo passaria
  password!: string;
}
