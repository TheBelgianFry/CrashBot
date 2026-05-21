// pu/puEvents.js
import { togglePUAlerts, sendPUStatusAlert } from './puUI.js';
import { checkForPUStatusChange } from './puStatus.js';
import { getAlertsEnabled } from './puStore.js';

export async function handlePUMessage(message, db) {
  const cmd = message.content.toLowerCase().trim();

  if (cmd === '!pustatus') {
    const { current } = await checkForPUStatusChange(db);
    if (!current) return;

    await message.reply(
      `PU is currently **${current.status}**${
        current.message ? ` — ${current.message}` : ''
      }.`
    );
  }
}

export async function handlePUReactionAdd(reaction, user, db) {
  // No PU reaction logic in original bot
  return;
}

export async function handlePUReactionRemove(reaction, user, db) {
  // No PU reaction logic in original bot
  return;
}

export async function handlePUButton(interaction, db) {
  if (interaction.customId === 'toggle_pu_alerts') {
    await togglePUAlerts(interaction, db);
  }
}

export async function runPUStatusWatcher(client, db) {
  setInterval(async () => {
    const guild = client.guilds.cache.first();
    if (!guild) return;

    const { current, previous, changed } = await checkForPUStatusChange(db);
    if (!changed) return;

    if (getAlertsEnabled()) {
      await sendPUStatusAlert(guild, current);
    }
  }, 60_000); // 1 minute
}
