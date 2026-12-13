export function createHealthModel(pool) {
  return {
    async probe() {
      if (!pool) {
        throw new Error('Database is not configured.');
      }
      await pool.query({ sql: 'SELECT 1', timeout: 2_000 });
    },
  };
}
