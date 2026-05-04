import { Router } from 'express';
import * as pagosController from '../controllers/pagos.js';
import { authorize } from '../middleware/role.middleware.js';

export const router = Router();

router.get('/', authorize(['ADMINISTRACION', 'DIRECCION']), pagosController.listar);
router.get('/:id', authorize(['ADMINISTRACION', 'DIRECCION']), pagosController.obtenerPorId);
router.post('/', authorize(['ADMINISTRACION']), pagosController.registrar);
router.patch('/:id/validar', authorize(['ADMINISTRACION', 'DIRECCION']), pagosController.validar);
