// crash/crashStore.js
import { Collection } from 'discord.js';

export const scoreCache = new Collection();

export async function primeMemoryCache(db) {
  const entries = await db.iterator();

  for await (const [key, value] of entries) {
    if (key.startsWith('shipcrashes_')) {
      const userId = key.replace('shipcrashes_', '');
      scoreCache.set(userId, value);
    }
  }
}

export function getUserCrashes(userId) {
  return scoreCache.get(userId) || 0;
}

export async function setUserCrashes(userId, amount, db) {
  scoreCache.set(userId, amount);
  await db.set(`shipcrashes_${userId}`, amount);
}

export function getAllCrashes() {
  return [...scoreCache.entries()];
}
