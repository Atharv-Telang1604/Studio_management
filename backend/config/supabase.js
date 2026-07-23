const { createClient } = require('@supabase/supabase-js');
const ws = require('ws');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;

let supabase = null;
let isSupabaseConfigured = false;

if (supabaseUrl && supabaseUrl !== 'https://your-supabase-project.supabase.co' && supabaseKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      },
      realtime: {
        transport: ws
      }
    });
    isSupabaseConfigured = true;
    console.log('✅ Connected live to Supabase Cloud Database:', supabaseUrl);
  } catch (err) {
    console.error('❌ Supabase initialization failed:', err.message);
  }
} else {
  console.log('⚠️  Supabase URL/Key missing in backend/.env.');
  console.log('💡 Running with local high-performance mock database engine (Pre-seeded with Google Sheet inventory).');
}

module.exports = {
  supabase,
  isSupabaseConfigured
};
