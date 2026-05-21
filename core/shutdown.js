// core/shutdown.js
export default function registerShutdownHandlers(client, db) {
  const shutdown = async () => {
    console.log('CrashBot shutting down…');

    try {
      await db.set('shutdownTimestamp', Date.now());
    } catch (err) {
      console.error('DB error during shutdown:', err);
    }

    client.destroy();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
