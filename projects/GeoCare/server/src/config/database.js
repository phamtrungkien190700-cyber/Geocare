import mysql from 'mysql2/promise';

export function createDatabasePool(env) {
  const user = env.DB_USER;
  const database = env.DB_NAME;
  const port = Number(env.DB_PORT || 3306);

  // The HTTP process can serve liveness checks while MySQL is unavailable.
  if (!user || !database || !Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  return mysql.createPool({
    host: env.DB_HOST || '127.0.0.1',
    port,
    user,
    password: env.DB_PASSWORD || '',
    database,
    connectTimeout: 2_000,
    connectionLimit: 5,
    waitForConnections: false,
  });
}
