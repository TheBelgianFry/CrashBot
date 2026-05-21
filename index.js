// index.js (ESM)

import createClient from './core/client.js';
import createDatabase from './core/database.js';
import registerEvents from './core/events.js';
import runStartup from './core/startup.js';
import startPUPolling from './pu/puStatus.js';
import registerShutdownHandlers from './core/shutdown.js';

// Initialize core systems
const client = createClient();
const db = createDatabase();

// Register modules
registerEvents(client, db);
runStartup(client, db);
startPUPolling(client, db);
registerShutdownHandlers(client, db);

// Environment validation
const { DISCORD_TOKEN } = process.env;

if (!DISCORD_TOKEN) {
  console.error('Missing DISCORD_TOKEN in environment variables');
  process.exit(1);
}

// Start bot
client.login(DISCORD_TOKEN);
