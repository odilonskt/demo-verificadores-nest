import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { AuthenticatedRequest } from '../auth/authenticated-request';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
import { usuarioPublico } from './usuario-publico';
import type { UsuarioPublico } from './usuario-publico';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll(): UsuarioPublico[] {
    return this.usersService.findAll().map(usuarioPublico);
  }

  @Get('me')
  me(@Req() req: AuthenticatedRequest): UsuarioPublico {
    return usuarioPublico(this.usersService.findOne(req.user.id));
  }

  @Get(':id')
  findOne(@Param('id') id: string): UsuarioPublico {
    return usuarioPublico(this.usersService.findOne(id));
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ): Promise<UsuarioPublico> {
    return usuarioPublico(await this.usersService.update(id, dto));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): void {
    this.usersService.remove(id);
  }
}
