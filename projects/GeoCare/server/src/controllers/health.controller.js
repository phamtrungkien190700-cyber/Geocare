export function createHealthController(healthService) {
  return {
    liveness(_request, response) {
      response.set('Cache-Control', 'no-store').json({ status: 'ok' });
    },
    async databaseReadiness(_request, response) {
      const isReady = await healthService.databaseIsReady();
      response.set('Cache-Control', 'no-store')
        .status(isReady ? 200 : 503)
        .json({ status: isReady ? 'ok' : 'error' });
    },
  };
}
