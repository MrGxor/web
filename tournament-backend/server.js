require('dotenv').config();
const express = require('express');
const app = express();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");

const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');

const { supabase } = require('./supabase'); // FIXED IMPORT

// ==========================
// JWT helper
// ==========================
const createToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ==========================
// MIDDLEWARE
// ==========================
app.use(express.json());
app.use(bodyParser.json());
app.use(helmet());
app.use(cors());

// ==========================
// REGISTER
// ==========================
app.post("/auth/register", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);
    const result = await db.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *",
      [username, email, hashed]
    );

    const token = createToken(result.rows[0]);
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Register gagal" });
  }
});

// ==========================
// LOGIN
// ==========================
app.post("/auth/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await db.query("SELECT * FROM users WHERE username = $1", [username]);

    if (!result.rows.length)
      return res.status(400).json({ error: "User tidak ditemukan" });

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);

    if (!valid)
      return res.status(400).json({ error: "Password salah" });

    const token = createToken(user);
    res.json({ token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login gagal" });
  }
});

// ==========================
// GOOGLE OAUTH
// ==========================
app.post("/auth/oauth", async (req, res) => {
  const { googleId, email } = req.body;

  try {
    let result = await db.query(
      "SELECT * FROM users WHERE google_id = $1",
      [googleId]
    );

    let user;

    if (!result.rows.length) {
      result = await db.query(
        "INSERT INTO users (username, email, google_id) VALUES ($1, $2, $3) RETURNING *",
        [email.split("@")[0], email, googleId]
      );
    }

    user = result.rows[0];
    const token = createToken(user);

    res.json({ token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OAuth gagal" });
  }
});

// ==========================
// RUN SERVER
// ==========================
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
