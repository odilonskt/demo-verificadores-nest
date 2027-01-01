import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { CabeNoBcrypt } from '../cabe-no-bcrypt';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(8)
  @CabeNoBcrypt()
  password?: string;
}
