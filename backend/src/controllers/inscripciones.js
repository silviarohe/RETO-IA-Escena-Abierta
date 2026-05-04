import * as inscripcionesService from '../services/inscripciones.js';
import { requireFields } from '../utils/validation.util.js';

export async function listar(req, res, next) {
  try {
    const inscripciones = await inscripcionesService.listar();
    res.json(inscripciones);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const inscripcion = await inscripcionesService.obtenerPorId(id);
    if (!inscripcion) {
      return res.status(404).json({ message: 'Inscripción no encontrada' });
    }
    res.json(inscripcion);
  } catch (err) {
    next(err);
  }
}

export async function crear(req, res, next) {
  try {
    requireFields(req.body, ['participanteId', 'actividadId']);
    const inscripcion = await inscripcionesService.crear(req.body);
    res.status(201).json(inscripcion);
  } catch (err) {
    next(err);
  }
}

export async function cancelar(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const { motivo } = req.body;
    const canceladaPor = req.user?.email || 'sistema';
    const inscripcion = await inscripcionesService.cancelar(id, canceladaPor, motivo);
    res.json(inscripcion);
  } catch (err) {
    next(err);
  }
}
