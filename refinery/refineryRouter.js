// refinery/refineryRouter.js
import { parseRefineryOrderText } from './refineryParser.js';
import { convertCSCUtoSCU } from './refineryMath.js';
import { addUserJob } from './refineryStore.js';
import { showJobConfirmation } from './refineryUI.js';

// OCR library placeholder — replace with your real OCR implementation
async function runOCROnImage(url) {
  // TODO: plug in your actual OCR function here
  return await fakeOCR(url);
}

export async function handleRefineryMessage(message, db) {
  if (message.attachments.size === 0) {
    return message.reply('Upload a refinery order screenshot to process it.');
  }

  const attachment = message.attachments.first();
  const imageUrl = attachment.url;

  await message.reply('⛏️ Processing refinery order…');

  // Run OCR
  const text = await runOCROnImage(imageUrl);

  // Parse rows
  const jobs = parseRefineryOrderText(text);

  if (jobs.length === 0) {
    return message.reply(
      "I couldn't detect any valid refinery rows. Make sure the screenshot shows the Material / QTY / Yield table."
    );
  }

  // For each job, open confirmation UI
  for (const job of jobs) {
    await showJobConfirmation(message, job);
  }
}

export async function handleRefineryInteraction(interaction, db) {
  // Your existing button/modal logic stays here
}
