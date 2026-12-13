export function createHealthService(healthModel) {
  return {
    async databaseIsReady() {
      try {
        await healthModel.probe();
        return true;
      } catch {
        return false;
      }
    },
  };
}
