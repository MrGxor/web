const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/register', (req, res) => {
  const { name, team_name, mode, contact, group_name } = req.body;
  if (!name || !mode) return res.status(400).json({ error: 'name and mode required' });

  const stmt = db.prepare('INSERT INTO players (name, team_name, mode, contact, group_name) VALUES (?, ?, ?, ?, ?)');
  const info = stmt.run(name, team_name || null, mode, contact || null, group_name || null);
  const player = db.prepare('SELECT * FROM players WHERE id = ?').get(info.lastInsertRowid);
  res.json({ ok: true, player });
});

router.get('/', (req, res) => {
  const { mode } = req.query;
  let rows;
  if (mode) rows = db.prepare('SELECT * FROM players WHERE mode = ? ORDER BY created_at DESC').all(mode);
  else rows = db.prepare('SELECT * FROM players ORDER BY created_at DESC').all();
  res.json({ ok: true, players: rows });
});

module.exports = router;
