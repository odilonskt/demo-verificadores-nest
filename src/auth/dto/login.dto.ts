import { IsEmail, IsString } from 'class-validator';
import { CabeNoBcrypt } from '../../users/cabe-no-bcrypt';

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @CabeNoBcrypt() // sem isto, senha de 72 bytes + sufixo passaria
  password!: string;
}
