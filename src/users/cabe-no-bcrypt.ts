import { ValidateBy } from 'class-validator';

// O bcrypt ignora o que passa de 72 bytes. Não usar @IsByteLength: ele lança
// URIError (500) com caractere UTF-16 solto; Buffer.byteLength não lança.
export function CabeNoBcrypt(): PropertyDecorator {
  return ValidateBy({
    name: 'cabeNoBcrypt',
    validator: {
      validate: (valor) =>
        typeof valor === 'string' && Buffer.byteLength(valor) <= 72,
      defaultMessage: () => 'password deve ter no máximo 72 bytes',
    },
  });
}
