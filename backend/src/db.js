const { Pool } = require('pg');
const { DATABASE_URL } = require('./config');

const pool = new Pool({
  connectionString: DATABASE_URL,
  // Neon/Render butuh SSL, koneksi lokal tidak
  ssl: DATABASE_URL && DATABASE_URL.includes('localhost') ? false
     : DATABASE_URL && DATABASE_URL.includes('127.0.0.1') ? false
     : { rejectUnauthorized: false },
});

module.exports = pool;
