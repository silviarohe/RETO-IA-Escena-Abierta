import { Router } from 'express';
import * as inscripcionesController from '../controllers/inscripciones.js';
import { authorize } from '../middleware/role.middleware.js';

export const router = Router();

router.get('/', authorize(['ADMINISTRACION', 'DIRECCION']), inscripcionesController.listar);
router.get('/:id', authorize(['ADMINISTRACION', 'DIRECCION']), inscripcionesController.obtenerPorId);
router.post('/', authorize(['ADMINISTRACION']), inscripcionesController.crear);
router.patch('/:id/cancelar', authorize(['ADMINISTRACION']), inscripcionesController.cancelar);
