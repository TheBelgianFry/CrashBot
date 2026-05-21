// crash/crashEvents.js
import {
  incrementCrashes,
  decrementCrashes,
  setCrashes,
  getRank
} from './crashLogic.js';

import { refreshLiveLeaderboard } from './crashUI.js';
import { scoreCache } from './crashStore.js';

export async function handleCrashMessage(message, db) {
  const args = message.content.trim().split(/\s+/);
  const cmd = args.shift().toLowerCase();

  if (cmd === '!addcrash') {
    const user = message.mentions.users.first() || message.author;
    const amount = parseInt(args[0] || '1', 10);
    const updated = await incrementCrashes(user.id, amount, db);

    await message.reply(`${user} now has **${updated}** crashes.`);
    await refreshLiveLeaderboard(message.guild, db);
  }

  if (cmd === '!removecrash') {
    const user = message.mentions.users.first() || message.author;
    const amount = parseInt(args[0] || '1', 10);
    const updated = await decrementCrashes(user.id, amount, db);

    await message.reply(`${user} now has **${updated}** crashes.`);
    await refreshLiveLeaderboard(message.guild, db);
  }

  if (cmd === '!setcrash') {
    const user = message.mentions.users.first() || message.author;
    const amount = parseInt(args[0] || '0', 10);
    const updated = await setCrashes(user.id, amount, db);

    await message.reply(`${user} now has **${updated}** crashes.`);
    await refreshLiveLeaderboard(message.guild, db);
  }

  if (cmd === '!crashrank') {
    const user = message.mentions.users.first() || message.author;
    const rank = getRank(user.id, scoreCache);

    await message.reply(
      rank
        ? `${user} is ranked **#${rank}** in crashes.`
        : `${user} has no recorded crashes.`
    );
  }
}

export async function handleCrashButton(interaction, db) {
  if (interaction.customId !== 'log_ship_crash') return;

  const updated = await incrementCrashes(interaction.user.id, 1, db);

  await interaction.reply({
    content: `Crash logged! You now have **${updated}** crashes.`,
    ephemeral: true
  });

  await refreshLiveLeaderboard(interaction.guild, db);
}
