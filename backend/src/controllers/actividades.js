import * as actividadesService from '../services/actividades.js';
import { requireFields } from '../utils/validation.util.js';

export async function listar(req, res, next) {
  try {
    const actividades = await actividadesService.listar();
    res.json(actividades);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const actividad = await actividadesService.obtenerPorId(id);
    if (!actividad) {
      return res.status(404).json({ message: 'Actividad no encontrada' });
    }
    res.json(actividad);
  } catch (err) {
    next(err);
  }
}

export async function crear(req, res, next) {
  try {
    requireFields(req.body, ['titulo', 'fechaInicio', 'fechaFin', 'aforoMaximo']);
    const actividad = await actividadesService.crear(req.body);
    res.status(201).json(actividad);
  } catch (err) {
    next(err);
  }
}

export async function actualizar(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const actividad = await actividadesService.actualizar(id, req.body);
    res.json(actividad);
  } catch (err) {
    next(err);
  }
}

export async function cambiarEstado(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    requireFields(req.body, ['estado']);
    const actividad = await actividadesService.cambiarEstado(id, req.body.estado);
    res.json(actividad);
  } catch (err) {
    next(err);
  }
}

export async function eliminar(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    await actividadesService.eliminar(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function obtenerOcupacion(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const info = await actividadesService.obtenerOcupacion(id);
    if (!info) {
      return res.status(404).json({ message: 'Actividad no encontrada' });
    }
    res.json(info);
  } catch (err) {
    next(err);
  }
}

export async function listadoAsistencia(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const listado = await actividadesService.listadoAsistencia(id);
    res.json(listado);
  } catch (err) {
    next(err);
  }
}
