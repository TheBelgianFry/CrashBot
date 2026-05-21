// core/events.js
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export default function registerEvents(client, db) {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const eventsPath = path.join(__dirname, '..', 'events');
  const files = fs.readdirSync(eventsPath).filter((f) => f.endsWith('.js'));

  for (const file of files) {
    const filePath = path.join(eventsPath, file);

    import(filePath)
      .then((module) => {
        const eventHandler = module.default;

        if (typeof eventHandler !== 'function') {
          console.warn(`Event file ${file} does not export a default function`);
          return;
        }

        eventHandler(client, db);
        console.log(`Loaded event: ${file}`);
      })
      .catch((err) => {
        console.error(`Failed to load event ${file}:`, err);
      });
  }
}
