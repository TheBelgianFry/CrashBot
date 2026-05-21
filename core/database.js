// core/database.js
import Keyv from 'keyv';
import SQLite from '@keyv/sqlite';

export default function createDatabase() {
  const db = new Keyv({
    store: new SQLite('sqlite://crashbot.sqlite')
  });

  db.on('error', (err) => {
    console.error('Keyv database error:', err);
  });

  return db;
}
