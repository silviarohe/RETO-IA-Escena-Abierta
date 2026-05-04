import { app } from './app.js';
import { ENV } from './config/env.js';

app.listen(ENV.PORT, () => {
  console.log(`Escena Abierta API escuchando en http://localhost:${ENV.PORT}`);
});
