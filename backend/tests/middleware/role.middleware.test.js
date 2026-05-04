import { describe, it, expect,jest } from '@jest/globals';
import { authorize } from '../../src/middleware/role.middleware.js';

function mockReq(user) {
  return { user };
}

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

describe('authorize middleware', () => {
  it('permite pasar si el usuario tiene rol permitido', () => {
    const req = mockReq({ role: 'ADMINISTRACION' });
    const res = mockRes();
    const next = jest.fn();

    const middleware = authorize('ADMINISTRACION', 'DIRECCION');
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.statusCode).toBe(200);
    expect(res.body).toBeNull();
  });

  it('devuelve 403 si el usuario no tiene rol permitido', () => {
    const req = mockReq({ rol: 'COLABORADOR' });
    const res = mockRes();
    const next = jest.fn();

    const middleware = authorize('ADMINISTRACION');
    middleware(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ message: 'Acceso denegado' });
  });

  it('devuelve 403 si no hay usuario en la request', () => {
    const req = mockReq(null);
    const res = mockRes();
    const next = jest.fn();

    const middleware = authorize('ADMINISTRACION');
    middleware(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ message: 'Acceso denegado' });
  });
});
