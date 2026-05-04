import { PrismaClient } from '@prisma/client';
import { comparePassword } from '../utils/password.util.js';
import { signToken } from '../config/jwt.config.js';

const prisma = new PrismaClient();

export async function login(email, password) {
  const user = await prisma.usuarioInterno.findUnique({
    where: { email }
  });

  if (!user) {
    const error = new Error('Credenciales inválidas');
    error.status = 401;
    throw error;
  }

  const valid = await comparePassword(password, user.password);
  if (!valid) {
    const error = new Error('Credenciales inválidas');
    error.status = 401;
    throw error;
  }

  const token = signToken({
    sub: user.id,
    email: user.email,
    role: user.rol,
    name: user.nombre
  });

  return {
    token,
    usuario: {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol
    }
  };
}
