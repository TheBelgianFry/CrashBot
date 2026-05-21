// pu/puStatus.js

export default function startPUPolling(client, db) {
  const API_URL = 'https://status.robertsspaceindustries.com/api/v1/live';

  async function checkStatus() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      const puStatus = data?.services?.pu?.status || 'unknown';

      await db.set('puStatus', puStatus);

      const channelId = process.env.PU_STATUS_CHANNEL;
      if (channelId) {
        const channel = client.channels.cache.get(channelId);
        if (channel) {
          channel.send(`PU Status: **${puStatus.toUpperCase()}**`);
        }
      }

      console.log(`PU status updated: ${puStatus}`);
    } catch (err) {
      console.error('PU status check failed:', err);
    }
  }

  // Run immediately on startup
  checkStatus();

  // Then every 5 minutes
  setInterval(checkStatus, 5 * 60 * 1000);
}
