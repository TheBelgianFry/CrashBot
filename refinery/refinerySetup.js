// refinery/refinerySetup.js
import { startRefineryNotifications } from './refineryNotifications.js';
import {
  handleRefineryMessage,
  handleRefineryInteraction
} from './refineryRouter.js';

export function setupRefinerySystem(client, db) {
  // Start background notifications
  startRefineryNotifications(client, db);

  // Listen for refinery commands
  client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // Only handle refinery-related commands
    if (
      message.content.startsWith('!refinery') ||
      message.content.startsWith('!jobs')
    ) {
      await handleRefineryMessage(message, db);
    }
  });

  // Listen for refinery UI interactions
  client.on('interactionCreate', async (interaction) => {
    await handleRefineryInteraction(interaction, db);
  });

  console.log('Refinery system initialized.');
}
