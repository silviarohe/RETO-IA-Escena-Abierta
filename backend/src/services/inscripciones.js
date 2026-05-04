import { PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();

export async function listar() {
  return prisma.inscripcion.findMany({
    include: {
      participante: true,
      actividad: true
    },
    orderBy: { fechaInscripcion: 'desc' }
  });
}

export async function obtenerPorId(id) {
  return prisma.inscripcion.findUnique({
    where: { id },
    include: {
      participante: true,
      actividad: true
    }
  });
}

export async function crear(data) {
  const { participanteId, actividadId } = data;

  const actividad = await prisma.actividad.findUnique({
    where: { id: actividadId },
    include: { inscripciones: true }
  });

  if (!actividad) {
    const error = new Error('Actividad no encontrada');
    error.status = 404;
    throw error;
  }

  if (actividad.estado !== 'ABIERTA') {
    const error = new Error('La actividad no está abierta a inscripciones');
    error.status = 400;
    throw error;
  }

  const confirmadas = actividad.inscripciones.filter(
    (i) => i.estado === 'CONFIRMADA'
  ).length;
  const hayPlazas = confirmadas < actividad.aforoMaximo;

  let estado = 'EN_ESPERA';
  if (hayPlazas) {
    estado = 'CONFIRMADA';
  }

  try {
    return await prisma.inscripcion.create({
      data: {
        participanteId,
        actividadId,
        estado
      }
    });
  } catch (error) {
    if (error.code === 'P2002') {
      const e = new Error('Ya existe una inscripción para este participante en esta actividad');
      e.status = 400;
      throw e;
    }
    throw error;
  }
}

export async function cancelar(id, canceladaPor, motivoCancelacion) {
  return prisma.$transaction(async (tx) => {
    const inscripcion = await tx.inscripcion.findUnique({
      where: { id }
    });

    if (!inscripcion) {
      const error = new Error('Inscripción no encontrada');
      error.status = 404;
      throw error;
    }

    if (inscripcion.estado === 'CANCELADA') {
      return inscripcion;
    }

    const inscripcionCancelada = await tx.inscripcion.update({
      where: { id },
      data: {
        estado: 'CANCELADA',
        canceladaPor,
        motivoCancelacion: motivoCancelacion || null
      }
    });

    if (inscripcion.estado === 'CONFIRMADA' ) {
      const siguienteEnEspera = await tx.inscripcion.findFirst({
        where: {
          actividadId: inscripcion.actividadId,
          estado: 'EN_ESPERA'
        },
        orderBy: { fechaInscripcion: 'asc' }
      });

      if (siguienteEnEspera) {
        await tx.inscripcion.update({
          where: { id: siguienteEnEspera.id },
          data: { estado: 'CONFIRMADA' }
        });
      }
    }

    return inscripcionCancelada;
  });
}
