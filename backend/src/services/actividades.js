import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function listar() {
  return prisma.actividad.findMany({
    orderBy: { fechaInicio: 'desc' }
  });
}

export async function obtenerPorId(id) {
  return prisma.actividad.findUnique({
    where: { id }
  });
}

export async function crear(data) {
  return prisma.actividad.create({
    data: {
      titulo: data.titulo,
      descripcion: data.descripcion || null,
      fechaInicio: new Date(data.fechaInicio),
      fechaFin: new Date(data.fechaFin),
      aforoMaximo: data.aforoMaximo,
      estado: data.estado || 'BORRADOR'
    }
  });
}

export async function actualizar(id, data) {
  return prisma.actividad.update({
    where: { id },
    data: {
      titulo: data.titulo,
      descripcion: data.descripcion || null,
      fechaInicio: new Date(data.fechaInicio),
      fechaFin: new Date(data.fechaFin),
      aforoMaximo: data.aforoMaximo,
      estado: data.estado
    }
  });
}

export async function cambiarEstado(id, nuevoEstado) {
  return prisma.actividad.update({
    where: { id },
    data: { estado: nuevoEstado }
  });
}

export async function eliminar(id) {
  await prisma.actividad.delete({
    where: { id }
  });
}

export async function obtenerOcupacion(id) {
  const actividad = await prisma.actividad.findUnique({
    where: { id },
    include: { inscripciones: true }
  });

  if (!actividad) return null;

  const confirmadas = actividad.inscripciones.filter((i) => i.estado === 'CONFIRMADA').length;
  const enEspera = actividad.inscripciones.filter((i) => i.estado === 'EN_ESPERA').length;
  const plazasLibres = Math.max(actividad.aforoMaximo - confirmadas, 0);

  return {
    actividadId: actividad.id,
    titulo: actividad.titulo,
    aforoMaximo: actividad.aforoMaximo,
    plazasOcupadas: confirmadas,
    plazasLibres,
    enEspera
  };
}

export async function listadoAsistencia(id) {
  const inscripciones = await prisma.inscripcion.findMany({
    where: {
      actividadId: id,
      OR: [{ estado: 'CONFIRMADA' }, { estado: 'PENDIENTE' }]
    },
    include: {
      participante: true
    },
    orderBy: { fechaInscripcion: 'asc' }
  });

  return inscripciones.map((i) => ({
    participanteId: i.participante.id,
    nombreCompleto: `${i.participante.nombre} ${i.participante.apellidos}`,
    email: i.participante.email,
    estadoInscripcion: i.estado
  }));
}
