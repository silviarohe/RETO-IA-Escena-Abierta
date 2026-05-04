import { describe, it, expect } from '@jest/globals';
import { hashPassword, comparePassword } from '../../src/utils/password.util.js';

describe('password.util', () => {
  it('hashPassword genera un hash distinto del texto plano', async () => {
    const plain = 'admin123';
    const hash = await hashPassword(plain);

    expect(hash).toBeDefined();
    expect(hash).not.toEqual(plain);
    expect(hash).toMatch(/^\$2[aby]\$.{56}$/); // formato típico bcrypt
  });

  it('comparePassword devuelve true si la contraseña coincide', async () => {
    const plain = 'direccion123';
    const hash = await hashPassword(plain);

    const ok = await comparePassword(plain, hash);
    expect(ok).toBe(true);
  });

  it('comparePassword devuelve false si la contraseña NO coincide', async () => {
    const hash = await hashPassword('colaborador123');

    const ok = await comparePassword('otra', hash);
    expect(ok).toBe(false);
  });

  it('comparePassword devuelve false si alguno de los parámetros es falsy', async () => {
    const ok1 = await comparePassword('', 'hash');
    const ok2 = await comparePassword('plain', '');
    const ok3 = await comparePassword('', '');

    expect(ok1).toBe(false);
    expect(ok2).toBe(false);
    expect(ok3).toBe(false);
  });
});
