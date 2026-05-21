// refinery/refineryNotifications.js
import { getUserJobs, setUserJobs } from './refineryStore.js';
import { estimateFinishTimestamp } from './refineryMath.js';

// How often the bot checks for finished jobs (ms)
const CHECK_INTERVAL = 60 * 1000; // 1 minute

// Start the notification loop
export function startRefineryNotifications(client, db) {
  setInterval(async () => {
    const guilds = client.guilds.cache;

    for (const [, guild] of guilds) {
      const members = await guild.members.fetch();

      for (const [, member] of members) {
        const userId = member.user.id;
        const jobs = getUserJobs(userId);

        if (!jobs || jobs.length === 0) continue;

        const now = Date.now();
        const remainingJobs = [];
        const finishedJobs = [];

        for (const job of jobs) {
          const finishTime = estimateFinishTimestamp(job);

          if (!finishTime || finishTime > now) {
            remainingJobs.push(job);
          } else {
            finishedJobs.push(job);
          }
        }

        // Save remaining jobs
        if (finishedJobs.length > 0) {
          await setUserJobs(userId, remainingJobs, db);
        }

        // Notify user
        for (const job of finishedJobs) {
          try {
            await member.send(
              `⛏️ **Your refinery job is complete!**\n` +
              `**Ore:** ${job.ore}\n` +
              `**Yield:** ${job.yield} SCU\n` +
              `**Method:** ${job.method}\n` +
              `**Location:** ${job.location}\n`
            );
          } catch (err) {
            console.error(`Failed to DM user ${userId}:`, err);
          }
        }
      }
    }
  }, CHECK_INTERVAL);
}
