import { IsEmail, IsString, MinLength } from 'class-validator';
import { CabeNoBcrypt } from '../../users/cabe-no-bcrypt';

export class RegisterDto {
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
