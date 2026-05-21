// crash/crashLogic.js
import { getUserCrashes, setUserCrashes } from './crashStore.js';

export async function incrementCrashes(userId, amount, db) {
  const current = getUserCrashes(userId);
  const updated = current + amount;
  await setUserCrashes(userId, updated, db);
  return updated;
}

export async function decrementCrashes(userId, amount, db) {
  const current = getUserCrashes(userId);
  const updated = Math.max(0, current - amount);
  await setUserCrashes(userId, updated, db);
  return updated;
}

export async function setCrashes(userId, value, db) {
  const updated = Math.max(0, value);
  await setUserCrashes(userId, updated, db);
  return updated;
}

export function getRank(userId, scoreCache) {
  const sorted = [...scoreCache.entries()].sort((a, b) => b[1] - a[1]);
  return sorted.findIndex(([id]) => id === userId) + 1 || null;
}
