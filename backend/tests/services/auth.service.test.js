import { describe, it, expect, jest, beforeEach } from '@jest/globals';

// 1) Mock de password.util
jest.unstable_mockModule('../../src/utils/password.util.js', () => ({
  __esModule: true,
  comparePassword: jest.fn(),
}));

// 2) Mock de jwt.config
jest.unstable_mockModule('../../src/config/jwt.config.js', () => ({
  __esModule: true,
  signToken: jest.fn(),
}));

// 3) Mock de Prisma
jest.unstable_mockModule('@prisma/client', () => {
  const mockFindUnique = jest.fn();
  const PrismaClient = jest.fn().mockImplementation(() => ({
    usuarioInterno: {
      findUnique: mockFindUnique,
    },
  }));
  return { PrismaClient, __esModule: true };
});

// 4) Importar módulos mockeados y el servicio
const passwordUtil = await import('../../src/utils/password.util.js');
const jwtConfig = await import('../../src/config/jwt.config.js');
const { PrismaClient } = await import('@prisma/client');
const { login } = await import('../../src/services/auth.js');

describe('auth.service login', () => {
  let prisma;

  beforeEach(() => {
    jest.clearAllMocks();
    prisma = new PrismaClient();
  });

  it('lanza error si el usuario no existe', async () => {
    prisma.usuarioInterno.findUnique.mockResolvedValueOnce(null);

    await expect(login('noexiste@correo.com', 'pwd')).rejects.toMatchObject({
      message: 'Credenciales inválidas',
      status: 401,
    });
  });

  it('lanza error si la contraseña no es válida', async () => {
    prisma.usuarioInterno.findUnique.mockResolvedValueOnce({
      id: 1,
      email: 'admin@escenaabierta.org',
      nombre: 'Admin',
      rol: 'ADMINISTRACION',
      password: 'hash',
    });

    passwordUtil.comparePassword.mockResolvedValueOnce(false);

    await expect(login('admin@escenaabierta.org', 'wrong')).rejects.toMatchObject({
      message: 'Credenciales inválidas',
      status: 401,
    });
  });

  it('devuelve token y usuario si las credenciales son válidas', async () => {
    prisma.usuarioInterno.findUnique.mockResolvedValueOnce({
      id: 1,
      email: 'admin@escenaabierta.org',
      nombre: 'Admin',
      rol: 'ADMINISTRACION',
      password: 'hash',
    });

    passwordUtil.comparePassword.mockResolvedValueOnce(true);
    jwtConfig.signToken.mockReturnValue('fake-jwt-token');

    const result = await login('admin@escenaabierta.org', 'admin123');

    expect(jwtConfig.signToken).toHaveBeenCalled();
    expect(result.token).toBe('fake-jwt-token');
    expect(result.usuario).toEqual({
      id: 1,
      nombre: 'Admin',
      email: 'admin@escenaabierta.org',
      rol: 'ADMINISTRACION',
    });
  });
});
