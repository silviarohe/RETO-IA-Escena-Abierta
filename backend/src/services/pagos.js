import { PrismaClient} from '@prisma/client';

const prisma = new PrismaClient();

export async function listar() {
  return prisma.pago.findMany({
    include: {
      inscripcion: {
        include: {
          participante: true,
          actividad: true
        }
      }
    },
    orderBy: { creadoEn: 'desc' }
  });
}

export async function obtenerPorId(id) {
  return prisma.pago.findUnique({
    where: { id },
    include: {
      inscripcion: {
        include: {
          participante: true,
          actividad: true
        }
      }
    }
  });
}

export async function registrar(data) {
  const { inscripcionId, importe, metodo, referenciaExterna } = data;

  const inscripcion = await prisma.inscripcion.findUnique({
    where: { id: inscripcionId }
  });

  if (!inscripcion) {
    const error = new Error('Inscripción no encontrada');
    error.status = 404;
    throw error;
  }

  return prisma.pago.create({
    data: {
      inscripcionId,
      importe,
      metodo: metodo || null,
      referenciaExterna: referenciaExterna || null,
      estado: 'REGISTRADO',
      fechaPago: new Date()
    }
  });
}

export async function validar(id) {
  return prisma.pago.update({
    where: { id },
    data: {
      estado: 'VALIDADO'
    }
  });
}
