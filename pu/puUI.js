// pu/puUI.js
import {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} from 'discord.js';

import { getAlertsEnabled, setAlertsEnabled } from './puStore.js';

export async function spawnPUAlertPanel(guild, db) {
  const channel = guild.channels.cache.find((c) => c.name === 'pu-alerts');
  if (!channel) return;

  const enabled = getAlertsEnabled();

  const embed = new EmbedBuilder()
    .setTitle('🌌 PU Status Alerts')
    .setColor(enabled ? 'Green' : 'Red')
    .setDescription(
      enabled
        ? 'Alerts are **enabled**. You will be notified when the PU status changes.'
        : 'Alerts are **disabled**. No notifications will be sent.'
    );

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('toggle_pu_alerts')
      .setLabel(enabled ? 'Disable Alerts' : 'Enable Alerts')
      .setStyle(enabled ? ButtonStyle.Danger : ButtonStyle.Success)
  );

  const messages = await channel.messages.fetch({ limit: 10 });
  const existing = messages.find((m) => m.author.id === guild.client.user.id);

  if (existing) {
    await existing.edit({ embeds: [embed], components: [row] });
  } else {
    await channel.send({ embeds: [embed], components: [row] });
  }
}

export async function sendPUStatusAlert(guild, status) {
  const channel = guild.channels.cache.find((c) => c.name === 'pu-alerts');
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setTitle('🚨 PU Status Update')
    .setColor(status.status === 'operational' ? 'Green' : 'Red')
    .addFields(
      { name: 'Status', value: status.status, inline: true },
      { name: 'Message', value: status.message || 'No message', inline: false }
    )
    .setTimestamp();

  await channel.send({ embeds: [embed] });
}

export async function togglePUAlerts(interaction, db) {
  const current = getAlertsEnabled();
  const updated = !current;

  await setAlertsEnabled(updated, db);

  await interaction.reply({
    content: updated
      ? 'PU alerts have been **enabled**.'
      : 'PU alerts have been **disabled**.',
    ephemeral: true
  });

  await spawnPUAlertPanel(interaction.guild, db);
}
