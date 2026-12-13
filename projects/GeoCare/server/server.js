import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { createApp } from './src/app.js';
import { createDatabasePool } from './src/config/database.js';
import { createHealthModel } from './src/models/health.model.js';

dotenv.config({ path: fileURLToPath(new URL('.env', import.meta.url)), quiet: true });

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('PORT must be an integer between 1 and 65535.');
  process.exitCode = 1;
} else {
  const pool = createDatabasePool(process.env);
  const app = createApp({ healthModel: createHealthModel(pool) });
  const server = app.listen(port, host);

  server.once('listening', () => console.log(`GeoCare backend listening on port ${port}.`));
  server.once('error', () => {
    console.error('GeoCare backend could not start listening. Check HOST and PORT.');
    process.exitCode = 1;
  });
}
