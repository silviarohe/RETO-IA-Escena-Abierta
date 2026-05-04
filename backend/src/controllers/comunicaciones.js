import * as comunicacionesService from '../services/comunicaciones.js';
import { requireFields } from '../utils/validation.util.js';

export async function listar(req, res, next) {
  try {
    const comunicaciones = await comunicacionesService.listar();
    res.json(comunicaciones);
  } catch (err) {
    next(err);
  }
}

export async function registrarYSimularEnvio(req, res, next) {
  try {
    requireFields(req.body, ['asunto', 'cuerpo']);
    const enviadoPor = req.user?.email || 'sistema';
    const comunicacion = await comunicacionesService.registrarYSimularEnvio(
      req.body,
      enviadoPor
    );
    res.status(201).json(comunicacion);
  } catch (err) {
    next(err);
  }
}
