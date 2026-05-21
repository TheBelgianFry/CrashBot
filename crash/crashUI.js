// crash/crashUI.js
import {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} from 'discord.js';

import { getAllCrashes } from './crashStore.js';

export async function refreshLiveLeaderboard(guild, db) {
  const channel = guild.channels.cache.find((c) => c.name === 'crash-leaderboard');
  if (!channel) return;

  const crashes = getAllCrashes()
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const embed = new EmbedBuilder()
    .setTitle('🚀 Ship Crash Leaderboard')
    .setColor('Orange')
    .setDescription(
      crashes.length === 0
        ? 'No crashes logged yet.'
        : crashes
            .map(
              ([userId, count], i) =>
                `**${i + 1}.** <@${userId}> — **${count}** crashes`
            )
            .join('\n')
    )
    .setTimestamp();

  const messages = await channel.messages.fetch({ limit: 10 });
  const existing = messages.find((m) => m.author.id === guild.client.user.id);

  if (existing) {
    await existing.edit({ embeds: [embed] });
  } else {
    await channel.send({ embeds: [embed] });
  }
}

export async function spawnCrashPanel(guild, db) {
  const channel = guild.channels.cache.find((c) => c.name === 'crash-panel');
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setTitle('🛠 Ship Crash Logger')
    .setColor('Red')
    .setDescription('Press the button below to log a ship crash.');

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('log_ship_crash')
      .setLabel('Log Crash')
      .setStyle(ButtonStyle.Danger)
  );

  await channel.send({ embeds: [embed], components: [row] });
}
