import * as authService from '../services/auth.js';
import { requireFields } from '../utils/validation.util.js';

export async function login(req, res, next) {
  try {
    requireFields(req.body, ['email', 'password']);
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
