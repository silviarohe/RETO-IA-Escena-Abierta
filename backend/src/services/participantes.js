import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function listar() {
  return prisma.participante.findMany({
    orderBy: { creadoEn: 'desc' }
  });
}

export async function obtenerPorId(id) {
  return prisma.participante.findUnique({
    where: { id }
  });
}

export async function crear(data) {
  return prisma.participante.create({
    data: {
      nombre: data.nombre,
      apellidos: data.apellidos,
      email: data.email,
      telefono: data.telefono || null,
      notas: data.notas || null
    }
  });
}

export async function actualizar(id, data) {
  return prisma.participante.update({
    where: { id },
    data: {
      nombre: data.nombre,
      apellidos: data.apellidos,
      telefono: data.telefono || null,
      notas: data.notas || null
    }
  });
}

export async function eliminar(id) {
  await prisma.participante.delete({
    where: { id }
  });
}
