// core/client.js
import { Client, GatewayIntentBits } from 'discord.js';

export default function createClient() {
  return new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent
    ]
  });
}
