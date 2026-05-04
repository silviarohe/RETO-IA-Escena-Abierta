export function requireFields(body, fields) {
  const missing = fields.filter(
    (f) => body[f] === undefined || body[f] === null || body[f] === ''
  );
  if (missing.length > 0) {
    const error = new Error(`Faltan campos obligatorios: ${missing.join(', ')}`);
    error.status = 400;
    throw error;
  }
}
