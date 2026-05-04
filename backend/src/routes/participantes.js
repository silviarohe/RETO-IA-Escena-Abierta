import { Router } from 'express';
import * as participantesController from '../controllers/participantes.js';
import { authorize } from '../middleware/role.middleware.js';

export const router = Router();

router.get('/', authorize(['ADMINISTRACION', 'DIRECCION']), participantesController.listar);
router.get('/:id', authorize(['ADMINISTRACION', 'DIRECCION']), participantesController.obtenerPorId);
router.post('/', authorize(['ADMINISTRACION']), participantesController.crear);
router.put('/:id', authorize(['ADMINISTRACION']), participantesController.actualizar);
router.delete('/:id', authorize(['ADMINISTRACION']), participantesController.eliminar);
