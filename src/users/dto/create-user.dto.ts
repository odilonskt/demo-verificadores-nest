import { IsByteLength, IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @IsByteLength(0, 72) // limite do bcrypt: o excedente seria ignorado
  password!: string;
}
