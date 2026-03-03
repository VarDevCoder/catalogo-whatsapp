import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { env } from './config/env.js';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();

// Middlewares globales de seguridad
app.use(helmet());
app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));

// Rate limiting (desactivado en tests)
if (env.NODE_ENV !== 'test') {
  app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  }));

  app.use('/api/v1/auth/login', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: { success: false, error: { code: 'TOO_MANY_REQUESTS', message: 'Demasiados intentos, intente más tarde' } },
  }));
  app.use('/api/v1/auth/register', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: { success: false, error: { code: 'TOO_MANY_REQUESTS', message: 'Demasiados intentos, intente más tarde' } },
  }));
}

// Rutas
app.use('/api/v1', routes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// Error handler global (SIEMPRE al final)
app.use(errorHandler);

// Iniciar servidor solo si no estamos en modo test
if (env.NODE_ENV !== 'test') {
  app.listen(env.PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${env.PORT}`);
    console.log(`Entorno: ${env.NODE_ENV}`);
  });
}

export { app };
