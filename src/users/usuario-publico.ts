import { User } from './user.entity';

export type UsuarioPublico = Pick<User, 'id' | 'name' | 'email' | 'createdAt'>;

// Lista explícita: campo novo na entidade não vaza sem alguém incluí-lo aqui.
export function usuarioPublico({
  id,
  name,
  email,
  createdAt,
}: User): UsuarioPublico {
  return { id, name, email, createdAt };
}
