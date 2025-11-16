require('dotenv').config();
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

// Pakai supabase.js saja
const { supabase } = require('../supabase');

// Cek env
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
  throw new Error('Supabase URL atau Key belum di-set di .env');
}

// JWT helper
const createToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ======================
// REGISTER
// ======================
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const result = await db.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *',
      [username, email, hashed]
    );
    const user = result.rows[0];
    const token = createToken(user);
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Register gagal' });
  }
});

// ======================
// LOGIN
// ======================
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await db.query('SELECT * FROM users WHERE username = $1', [username]);
    if (!result.rows.length) return res.status(400).json({ error: 'User tidak ditemukan' });

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: 'Password salah' });

    const token = createToken(user);
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login gagal' });
  }
});

// ======================
// GOOGLE OAUTH
// ======================
router.post('/oauth', async (req, res) => {
  const { googleId, email } = req.body;

  try {
    let result = await db.query('SELECT * FROM users WHERE google_id = $1', [googleId]);
    let user;

    if (!result.rows.length) {
      result = await db.query(
        'INSERT INTO users (username, email, google_id) VALUES ($1, $2, $3) RETURNING *',
        [null, email, googleId]
      );
      user = result.rows[0];
      return res.json({ user, needUsername: true });
    } else {
      user = result.rows[0];
      if (!user.username) return res.json({ user, needUsername: true });
    }

    const token = createToken(user);
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'OAuth gagal' });
  }
});

// ======================
// COMPLETE PROFILE
// ======================
router.post('/complete-profile', async (req, res) => {
  const { userId, username } = req.body;
  try {
    const result = await db.query(
      'UPDATE users SET username = $1 WHERE id = $2 RETURNING *',
      [username, userId]
    );
    const user = result.rows[0];
    const token = createToken(user);
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lengkapi profil gagal' });
  }
});

module.exports = router;
