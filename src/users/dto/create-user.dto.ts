import { IsEmail, IsString, MinLength } from 'class-validator';
import { CabeNoBcrypt } from '../cabe-no-bcrypt';

export class CreateUserDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  @CabeNoBcrypt()
  password!: string;
}
