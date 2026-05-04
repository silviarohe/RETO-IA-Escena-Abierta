import { Router } from 'express';
import * as comunicacionesController from '../controllers/comunicaciones.js';
import { authorize } from '../middleware/role.middleware.js';

export const router = Router();

router.get('/', authorize(['ADMINISTRACION', 'DIRECCION']), comunicacionesController.listar);
router.post(
  '/',
  authorize(['ADMINISTRACION', 'DIRECCION']),
  comunicacionesController.registrarYSimularEnvio
);
