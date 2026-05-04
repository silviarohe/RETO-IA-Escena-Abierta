import { describe, it, expect, beforeEach, jest } from '@jest/globals';

// Mock de PrismaClient específico para inscripciones
jest.unstable_mockModule('@prisma/client', () => {
  const mockActividadFindUnique = jest.fn();
  const mockInscripcionFindUnique = jest.fn();
  const mockInscripcionCreate = jest.fn();
  const mockInscripcionUpdate = jest.fn();
  const mockInscripcionFindFirst = jest.fn();

  const PrismaClient = jest.fn().mockImplementation(() => ({
    actividad: {
      findUnique: mockActividadFindUnique,
    },
    inscripcion: {
      findUnique: mockInscripcionFindUnique,
      create: mockInscripcionCreate,
      update: mockInscripcionUpdate,
      findFirst: mockInscripcionFindFirst,
    },
    $transaction: async (fn) => {
      // Ejecutamos la función de transacción pasando el mismo "client" mock
      return fn({
        actividad: {
          findUnique: mockActividadFindUnique,
        },
        inscripcion: {
          findUnique: mockInscripcionFindUnique,
          create: mockInscripcionCreate,
          update: mockInscripcionUpdate,
          findFirst: mockInscripcionFindFirst,
        },
      });
    },
  }));

  return {
    PrismaClient,
    __esModule: true,
    _mocks: {
      mockActividadFindUnique,
      mockInscripcionFindUnique,
      mockInscripcionCreate,
      mockInscripcionUpdate,
      mockInscripcionFindFirst,
    },
  };
});

const { PrismaClient, _mocks } = await import('@prisma/client');
const { crear, cancelar } = await import('../../src/services/inscripciones.js');

describe('inscripciones.service', () => {
  let prisma;

  beforeEach(() => {
    jest.clearAllMocks();
    prisma = new PrismaClient();
  });

  it('lanza error 404 si la actividad no existe', async () => {
    _mocks.mockActividadFindUnique.mockResolvedValueOnce(null);

    await expect(crear({ participanteId: 1, actividadId: 1 })).rejects.toMatchObject({
      status: 404,
    });
  });

  it('crea inscripción CONFIRMADA cuando hay plazas y actividad ABIERTA', async () => {
    _mocks.mockActividadFindUnique.mockResolvedValueOnce({
      id: 1,
      titulo: 'Taller',
      estado: 'ABIERTA',
      aforoMaximo: 10,
      inscripciones: [{ id: 1, estado: 'CONFIRMADA' }, { id: 2, estado: 'CONFIRMADA' }],
    });

    _mocks.mockInscripcionCreate.mockResolvedValueOnce({
      id: 3,
      participanteId: 1,
      actividadId: 1,
      estado: 'CONFIRMADA',
    });

    const result = await crear({ participanteId: 1, actividadId: 1 });

    expect(_mocks.mockInscripcionCreate).toHaveBeenCalled();
    expect(result.estado).toBe('CONFIRMADA');
  });

  it('crea inscripción EN_ESPERA cuando no hay plazas', async () => {
    _mocks.mockActividadFindUnique.mockResolvedValueOnce({
      id: 1,
      titulo: 'Taller',
      estado: 'ABIERTA',
      aforoMaximo: 2,
      inscripciones: [
        { id: 1, estado: 'CONFIRMADA' },
        { id: 2, estado: 'CONFIRMADA' },
      ],
    });

    _mocks.mockInscripcionCreate.mockResolvedValueOnce({
      id: 3,
      participanteId: 2,
      actividadId: 1,
      estado: 'EN_ESPERA',
    });

    const result = await crear({ participanteId: 2, actividadId: 1 });

    expect(_mocks.mockInscripcionCreate).toHaveBeenCalled();
    expect(result.estado).toBe('EN_ESPERA');
  });

  it('lanza error 400 si ya existe una inscripción duplicada (P2002)', async () => {
    _mocks.mockActividadFindUnique.mockResolvedValueOnce({
      id: 1,
      titulo: 'Taller',
      estado: 'ABIERTA',
      aforoMaximo: 10,
      inscripciones: [],
    });

    const prismaError = new Error('Unique constraint failed');
    prismaError.code = 'P2002';
    _mocks.mockInscripcionCreate.mockRejectedValueOnce(prismaError);

    await expect(crear({ participanteId: 1, actividadId: 1 })).rejects.toMatchObject({
      status: 400,
    });
  });

  it('cancelar lanza 404 si la inscripción no existe', async () => {
    // $transaction llamará a fn con tx; nuestro mockInscripcionFindUnique actúa como tx.inscripcion.findUnique
    _mocks.mockInscripcionFindUnique.mockResolvedValueOnce(null);

    await expect(cancelar(1, 'admin', 'motivo')).rejects.toMatchObject({
      status: 404,
    });
  });
});
