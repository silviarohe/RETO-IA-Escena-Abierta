import * as pagosService from '../services/pagos.js';
import { requireFields } from '../utils/validation.util.js';

export async function listar(req, res, next) {
  try {
    const pagos = await pagosService.listar();
    res.json(pagos);
  } catch (err) {
    next(err);
  }
}

export async function obtenerPorId(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const pago = await pagosService.obtenerPorId(id);
    if (!pago) {
      return res.status(404).json({ message: 'Pago no encontrado' });
    }
    res.json(pago);
  } catch (err) {
    next(err);
  }
}

export async function registrar(req, res, next) {
  try {
    requireFields(req.body, ['inscripcionId', 'importe']);
    const pago = await pagosService.registrar(req.body);
    res.status(201).json(pago);
  } catch (err) {
    next(err);
  }
}

export async function validar(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const pago = await pagosService.validar(id);
    res.json(pago);
  } catch (err) {
    next(err);
  }
}
