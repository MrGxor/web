require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Ambil env
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY; // fallback biar gak error

// Debug kalau masih kosong
if (!supabaseUrl || !supabaseKey) {
  console.error('DEBUG ENV:', {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
  });
  throw new Error('Supabase URL / KEY tidak terbaca dari .env');
}

// Buat client
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = { supabase };
