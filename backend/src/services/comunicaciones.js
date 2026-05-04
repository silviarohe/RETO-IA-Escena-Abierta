import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function listar() {
  return prisma.comunicacion.findMany({
    orderBy: { enviadoEn: 'desc' }
  });
}

export async function registrarYSimularEnvio(data, enviadoPor) {
  const comunicacion = await prisma.comunicacion.create({
    data: {
      participanteId: data.participanteId || null,
      actividadId: data.actividadId || null,
      tipo: data.tipo || 'GENERAL',
      canal: data.canal || 'EMAIL',
      asunto: data.asunto,
      cuerpo: data.cuerpo,
      enviadoPor
    }
  });

  console.log('Simulación envío comunicación:', {
    toParticipanteId: comunicacion.participanteId,
    actividadId: comunicacion.actividadId,
    canal: comunicacion.canal,
    asunto: comunicacion.asunto
  });

  return comunicacion;
}
