import { Router } from 'express';
import { createHealthController } from '../controllers/health.controller.js';
import { createHealthService } from '../services/health.service.js';

export function createHealthRouter(healthModel) {
  const router = Router();
  const controller = createHealthController(createHealthService(healthModel));
  router.get('/', controller.liveness);
  router.get('/database', controller.databaseReadiness);
  return router;
}
