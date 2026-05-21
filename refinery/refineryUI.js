// refinery/refineryUI.js
import {
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ButtonBuilder,
  ButtonStyle
} from 'discord.js';

import {
  getUserJobs,
  addUserJob,
  removeUserJob
} from './refineryStore.js';

// -----------------------------
// UI COMPONENTS
// -----------------------------

function getOreSelectRow() {
  return new ActionRowBuilder().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId('refinery_select_ore')
      .setPlaceholder('Select ore to refine')
      .addOptions([
        { label: 'Quantanium', value: 'Quantanium' },
        { label: 'Bexalite', value: 'Bexalite' },
        { label: 'Taranite', value: 'Taranite' },
        { label: 'Laranite', value: 'Laranite' },
        { label: 'Agricium', value: 'Agricium' },
        { label: 'Hephaestanite', value: 'Hephaestanite' }
      ])
  );
}

function getManualOreButton() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('refinery_manual_ore')
      .setLabel('Enter Ore Manually')
      .setStyle(ButtonStyle.Primary)
  );
}

function getManualOreModal() {
  return new ModalBuilder()
    .setCustomId('refinery_manual_modal')
    .setTitle('Enter Ore Name')
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId('ore_name')
          .setLabel('Ore Name')
          .setStyle(TextInputStyle.Short)
      )
    );
}

function getRefineryModal(ore) {
  return new ModalBuilder()
    .setCustomId(`refinery_modal_${ore}`)
    .setTitle(`Refine ${ore}`)
    .addComponents(
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId('amount')
          .setLabel('Amount (SCU)')
          .setStyle(TextInputStyle.Short)
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId('method')
          .setLabel('Refining Method')
          .setStyle(TextInputStyle.Short)
      ),
      new ActionRowBuilder().addComponents(
        new TextInputBuilder()
          .setCustomId('time')
          .setLabel('Time (hours)')
          .setStyle(TextInputStyle.Short)
      )
    );
}

// -----------------------------
// PANEL + JOB LIST
// -----------------------------

export async function sendRefineryPanel(channel) {
  const embed = new EmbedBuilder()
    .setTitle('⛏ Refinery Job Creator')
    .setColor('Blue')
    .setDescription('Select an ore or enter one manually.');

  await channel.send({
    embeds: [embed],
    components: [getOreSelectRow(), getManualOreButton()]
  });
}

export async function sendJobList(channel, userId) {
  const jobs = getUserJobs(userId);

  const embed = new EmbedBuilder()
    .setTitle('📦 Your Refinery Jobs')
    .setColor('Purple')
    .setDescription(
      jobs.length === 0
        ? 'You have no active refinery jobs.'
        : jobs
            .map(
              (job, i) =>
                `**${i + 1}.** ${job.ore} — ${job.amount} SCU — ${job.method} — ${job.time}h`
            )
            .join('\n')
    );

  const rows = jobs.map((job) =>
    new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId(`refinery_remove_${job.id}`)
        .setLabel(`Remove ${job.ore}`)
        .setStyle(ButtonStyle.Danger)
    )
  );

  await channel.send({
    embeds: [embed],
    components: rows
  });
}

// -----------------------------
// INTERACTION HANDLERS
// -----------------------------

export async function handleRefineryOreSelect(interaction) {
  const ore = interaction.values[0];
  const modal = getRefineryModal(ore);
  await interaction.showModal(modal);
}

export async function handleManualOreButton(interaction) {
  const modal = getManualOreModal();
  await interaction.showModal(modal);
}

export async function handleManualOreModal(interaction) {
  const ore = interaction.fields.getTextInputValue('ore_name');
  const modal = getRefineryModal(ore);
  await interaction.showModal(modal);
}

export async function handleRefineryModal(interaction, db) {
  const ore = interaction.customId.replace('refinery_modal_', '');
  const amount = interaction.fields.getTextInputValue('amount');
  const method = interaction.fields.getTextInputValue('method');
  const time = interaction.fields.getTextInputValue('time');

  const job = { ore, amount, method, time };

  const newJob = await addUserJob(interaction.user.id, job, db);

  await interaction.reply({
    content: `Refinery job added: **${newJob.ore}**, ${newJob.amount} SCU, ${newJob.method}, ${newJob.time}h.`,
    ephemeral: true
  });
}

export async function handleRefineryRemove(interaction, db) {
  const jobId = interaction.customId.replace('refinery_remove_', '');
  await removeUserJob(interaction.user.id, jobId, db);

  await interaction.reply({
    content: 'Refinery job removed.',
    ephemeral: true
  });
}
