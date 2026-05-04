import { PrismaClient} from '@prisma/client';
import { hashPassword } from '../src/utils/password.util.js';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed Escena Abierta...');

  const adminPass = await hashPassword('admin123');
  const dirPass = await hashPassword('direccion123');
  const colabPass = await hashPassword('colaborador123');

  await prisma.usuarioInterno.deleteMany();

  await prisma.usuarioInterno.create({
    data: {
      nombre: 'Admin General',
      email: 'admin@escenaabierta.org',
      password: adminPass,
      rol: 'ADMINISTRACION'
    }
  });

  await prisma.usuarioInterno.create({
    data: {
      nombre: 'Dirección Escénica',
      email: 'direccion@escenaabierta.org',
      password: dirPass,
      rol: 'DIRECCION'
    }
  });

   await prisma.usuarioInterno.create({
    data: {
      nombre: 'Colaborador Sala',
      email: 'colaborador@escenaabierta.org',
      password: colabPass,
      rol: 'COLABORADOR'
    }
  });

  const laura = await prisma.participante.upsert({
    where: { email: 'laura.participante@correo.com' },
    update: {},
    create: {
      nombre: 'Laura',
      apellidos: 'García Pérez',
      email: 'laura.participante@correo.com',
      telefono: '600000001'
    }
  });

  const carlos = await prisma.participante.upsert({
    where: { email: 'carlos.participante@correo.com' },
    update: {},
    create: {
      nombre: 'Carlos',
      apellidos: 'López Díaz',
      email: 'carlos.participante@correo.com',
      telefono: '600000002'
    }
  });

  const ahora = new Date();
  const enUnaSemana = new Date(ahora.getTime() + 7 * 24 * 60 * 60 * 1000);

  const tallerTeatro = await prisma.actividad.create({
    data: {
      titulo: 'Taller de Teatro Inicial',
      descripcion: 'Introducción a la interpretación y expresión corporal.',
      fechaInicio: ahora,
      fechaFin: enUnaSemana,
      aforoMaximo: 1,
      estado: 'ABIERTA'
    }
  });

  await prisma.inscripcion.create({
    data: {
      participanteId: laura.id,
      actividadId: tallerTeatro.id,
      estado: 'CONFIRMADA'
    }
  });

  await prisma.inscripcion.create({
    data: {
      participanteId: carlos.id,
      actividadId: tallerTeatro.id,
      estado: 'EN_ESPERA'
    }
  });

  console.log('Seed completado.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
