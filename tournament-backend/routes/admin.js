const express = require('express');
const router = express.Router();
const db = require('../db');
require('dotenv').config();

router.post('/login', (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: 'password required' });
  if (password !== process.env.ADMIN_PASSWORD) return res.status(401).json({ error: 'invalid' });
  return res.json({ ok: true, token: 'ADMIN_TOKEN_SIMPLE' });
});

function adminAuth(req, res, next) {
  const tok = req.headers['x-admin-token'];
  if (tok === 'ADMIN_TOKEN_SIMPLE') return next();
  return res.status(401).json({ error: 'unauthorized' });
}

router.get('/players', adminAuth, (req, res) => {
  const rows = db.prepare('SELECT * FROM players ORDER BY created_at DESC').all();
  res.json({ ok: true, players: rows });
});

router.post('/players/:id/verify', adminAuth, (req, res) => {
  const id = req.params.id;
  db.prepare('UPDATE players SET verified = 1 WHERE id = ?').run(id);
  const p = db.prepare('SELECT * FROM players WHERE id = ?').get(id);
  res.json({ ok: true, player: p });
});

router.post('/players/:id/update', adminAuth, (req, res) => {
  const id = req.params.id;
  const { score, result, group_name } = req.body;
  db.prepare('UPDATE players SET score = COALESCE(?, score), result = COALESCE(?, result), group_name = COALESCE(?, group_name) WHERE id = ?').run(score || null, result || null, group_name || null, id);
  const p = db.prepare('SELECT * FROM players WHERE id = ?').get(id);
  res.json({ ok: true, player: p });
});

router.delete('/players/:id', adminAuth, (req, res) => {
  const id = req.params.id;
  db.prepare('DELETE FROM players WHERE id = ?').run(id);
  res.json({ ok: true });
});

module.exports = router;
