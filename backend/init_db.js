const mariadb = require('mariadb');
const fs = require('fs');
require('dotenv').config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  connectionLimit: 5,
  multipleStatements: true
});

async function initDatabase() {
  let conn;
  try {
    conn = await pool.getConnection();
    
    // Create database if not exists
    await conn.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    await conn.query(`USE ${process.env.DB_NAME}`);
    
    // Drop tables if exist
    await conn.query('DROP TABLE IF EXISTS cart_items');
    await conn.query('DROP TABLE IF EXISTS carts');
    await conn.query('DROP TABLE IF EXISTS orders');
    await conn.query('DROP TABLE IF EXISTS password_resets');
    await conn.query('DROP TABLE IF EXISTS users');
    await conn.query('DROP TABLE IF EXISTS products');
    
    const sql = fs.readFileSync('init.sql', 'utf8');
    await conn.query(sql);
    console.log('✅ Banco de dados inicializado com sucesso!');
  } catch (err) {
    console.error('❌ Erro ao inicializar banco de dados:', err);
  } finally {
    if (conn) conn.release();
    pool.end();
  }
}

initDatabase();