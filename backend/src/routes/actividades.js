import { Router } from 'express';
import * as actividadesController from '../controllers/actividades.js';
import { authorize } from '../middleware/role.middleware.js';

export const router = Router();

router.get('/', authorize(['ADMINISTRACION', 'DIRECCION']), actividadesController.listar);
router.get('/:id', authorize(['ADMINISTRACION', 'DIRECCION']), actividadesController.obtenerPorId);
router.get('/:id/ocupacion', authorize(['ADMINISTRACION', 'DIRECCION']), actividadesController.obtenerOcupacion);
router.get(
  '/:id/asistencia',
  authorize(['ADMINISTRACION', 'DIRECCION', 'COLABORADOR']),
  actividadesController.listadoAsistencia
);

router.post('/', authorize(['ADMINISTRACION', 'DIRECCION']), actividadesController.crear);
router.put('/:id', authorize(['ADMINISTRACION', 'DIRECCION']), actividadesController.actualizar);
router.patch('/:id/estado', authorize(['ADMINISTRACION', 'DIRECCION']), actividadesController.cambiarEstado);
router.delete('/:id', authorize(['ADMINISTRACION']), actividadesController.eliminar);
