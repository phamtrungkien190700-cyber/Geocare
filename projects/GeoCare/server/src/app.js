import express from 'express';
import { createHealthRouter } from './routes/health.routes.js';
import { handleError, handleNotFound } from './middlewares/errors.js';

export function createApp({ healthModel }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());
  app.use('/api/health', createHealthRouter(healthModel));
  app.use(handleNotFound);
  app.use(handleError);
  return app;
}
