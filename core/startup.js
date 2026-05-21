// core/startup.js
export default async function runStartup(client, db) {
  console.log('====================================');
  console.log('   🐧 CrashBot Boot Sequence Start');
  console.log('====================================');

  try {
    await db.set('lastStartup', Date.now());
    console.log('✔ Database link established');
  } catch (err) {
    console.error('✖ Database error:', err);
  }

  console.log(`✔ Connected as: ${client.user.tag}`);
  console.log(`✔ Operating in ${client.guilds.cache.size} guild(s)`);
  console.log('✔ Pico the Penguin has blessed this session');

  console.log('====================================');
  console.log('   🚀 CrashBot Systems Online');
  console.log('====================================');
}
