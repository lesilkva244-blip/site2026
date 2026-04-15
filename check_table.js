// Verificar estrutura da tabela users
const mariadb = require('mariadb');
require('dotenv').config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5
});

async function checkTableStructure() {
  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query('DESCRIBE users');
    console.log('Estrutura da tabela users:');
    result.forEach(column => {
      console.log(`${column.Field}: ${column.Type} ${column.Null === 'YES' ? 'NULL' : 'NOT NULL'} ${column.Key ? `(${column.Key})` : ''}`);
    });
  } catch (err) {
    console.error('Erro ao verificar tabela:', err);
  } finally {
    if (conn) conn.release();
    pool.end();
  }
}

checkTableStructure();