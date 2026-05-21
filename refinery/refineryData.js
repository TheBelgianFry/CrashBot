// refinery/refineryStore.js
import { Collection } from 'discord.js';
import crypto from 'crypto';

export const refineryJobs = new Collection();

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function createJobId() {
  return crypto.randomBytes(6).toString('hex');
}

export async function loadRefineryJobs(db) {
  const entries = await db.iterator();

  for await (const [key, value] of entries) {
    if (!key.startsWith('refinery_')) continue;

    const userId = key.replace('refinery_', '');
    const jobs = safeArray(value)
      .filter((j) => j && typeof j === 'object' && j.id)
      .map((j) => ({
        id: j.id,
        ore: j.ore,
        amount: j.amount,
        method: j.method,
        time: j.time,
        location: j.location || null,
        type: j.type || 'ore',
        createdAt: j.createdAt || Date.now()
      }));

    refineryJobs.set(userId, jobs);
  }
}

export function getUserJobs(userId) {
  return refineryJobs.get(userId) || [];
}

export async function setUserJobs(userId, jobs, db) {
  refineryJobs.set(userId, jobs);
  await db.set(`refinery_${userId}`, jobs);
}

export async function addUserJob(userId, job, db) {
  const current = getUserJobs(userId);

  const newJob = {
    id: createJobId(),
    ore: job.ore,
    amount: job.amount,
    method: job.method,
    time: job.time,
    location: job.location || null,
    type: job.type || 'ore',
    createdAt: Date.now()
  };

  const updated = [...current, newJob];
  await setUserJobs(userId, updated, db);

  return newJob;
}

export async function removeUserJob(userId, jobId, db) {
  const current = getUserJobs(userId);
  const updated = current.filter((j) => j.id !== jobId);

  await setUserJobs(userId, updated, db);
  return updated;
}
