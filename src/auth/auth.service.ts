import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { User } from '../users/user.entity';
import { BCRYPT_ROUNDS, UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

// Hash de uma senha que ninguém conhece: e-mail inexistente gasta o mesmo tempo que senha errada.
const HASH_FICTICIO = bcrypt.hashSync(randomUUID(), BCRYPT_ROUNDS);

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  register(dto: RegisterDto): Promise<User> {
    return this.usersService.create(dto);
  }

  async login(dto: LoginDto): Promise<{ access_token: string }> {
    const user = this.usersService.findByEmail(dto.email);
    const senhaConfere = await bcrypt.compare(
      dto.password,
      user?.passwordHash ?? HASH_FICTICIO,
    );

    if (!user || !senhaConfere) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const access_token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });
    return { access_token };
  }
}
