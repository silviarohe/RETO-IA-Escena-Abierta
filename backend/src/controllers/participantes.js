import * as participantesService from '../services/participantes.js';
import { requireFields } from '../utils/validation.util.js';

export async function listar(req, res, next) {
  try {
    const participantes = await participantesService.listar();
    res.json(participantes);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const participante = await participantesService.obtenerPorId(id);
    if (!participante) {
      return res.status(404).json({ message: 'Participante no encontrado' });
    }
    res.json(participante);
  } catch (err) {
    next(err);
  }
}

export async function crear(req, res, next) {
  try {
    requireFields(req.body, ['nombre', 'apellidos', 'email']);
    const participante = await participantesService.crear(req.body);
    res.status(201).json(participante);
  } catch (err) {
    next(err);
  }
}

export async function actualizar(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const participante = await participantesService.actualizar(id, req.body);
    res.json(participante);
  } catch (err) {
    next(err);
  }
}

export async function eliminar(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    await participantesService.eliminar(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
