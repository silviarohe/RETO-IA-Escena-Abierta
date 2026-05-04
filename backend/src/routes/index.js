import { Router } from 'express';
import { router as authRouter } from './auth.js';
import { router as participantesRouter } from './participantes.js';
import { router as actividadesRouter } from './actividades.js';
import { router as inscripcionesRouter } from './inscripciones.js';
import { router as pagosRouter } from './pagos.js';
import { router as comunicacionesRouter } from './comunicaciones.js';
import { authenticate } from '../middleware/auth.middleware.js';

export const router = Router();

router.use('/auth', authRouter);

router.use(authenticate);
router.use('/participantes', participantesRouter);
router.use('/actividades', actividadesRouter);
router.use('/inscripciones', inscripcionesRouter);
router.use('/pagos', pagosRouter);
router.use('/comunicaciones', comunicacionesRouter);
