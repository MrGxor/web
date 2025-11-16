// init-db.js
const Database = require('better-sqlite3');
const db = new Database('./tournament.sqlite');

// Buat tabel players
db.prepare(`
  CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    team TEXT,
    score INTEGER DEFAULT 0
  )
`).run();

// Buat tabel groups
db.prepare(`
  CREATE TABLE IF NOT EXISTS groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    capacity INTEGER DEFAULT 4
  )
`).run();

// Buat tabel matches
db.prepare(`
  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    group_id INTEGER,
    player1_id INTEGER,
    player2_id INTEGER,
    result TEXT,
    FOREIGN KEY (group_id) REFERENCES groups(id),
    FOREIGN KEY (player1_id) REFERENCES players(id),
    FOREIGN KEY (player2_id) REFERENCES players(id)
  )
`).run();

console.log('✅ Database dan tabel berhasil dibuat!');
db.close();
