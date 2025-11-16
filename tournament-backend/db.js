const Database = require('better-sqlite3');
const path = require('path');
require('dotenv').config();

const DB_PATH = process.env.SQLITE_DB || path.join(__dirname, 'tournament.sqlite');
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');

db.exec(`
CREATE TABLE IF NOT EXISTS players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  team_name TEXT,
  mode TEXT NOT NULL,
  contact TEXT,
  group_name TEXT,
  score INTEGER DEFAULT 0,
  result TEXT,
  paid INTEGER DEFAULT 0,
  verified INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now','localtime'))
);
`);

module.exports = db;
