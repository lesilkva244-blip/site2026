const mariadb = require('mariadb');
require('dotenv').config();

const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

async function createOrdersTable() {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query(`CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id BIGINT NULL,
      product_name VARCHAR(255) NOT NULL,
      quantity INT NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      total_amount DECIMAL(12,2) NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(255) NOT NULL,
      endereco VARCHAR(255) NULL,
      numero VARCHAR(20) NULL,
      complemento VARCHAR(255) NULL,
      bairro VARCHAR(255) NULL,
      cidade VARCHAR(100) NULL,
      estado VARCHAR(50) NULL,
      cep VARCHAR(20) NULL,
      payment_method VARCHAR(50) NOT NULL,
      payment_id VARCHAR(255),
      status VARCHAR(50) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);
    console.log('✅ Tabela orders criada com sucesso!');
  } catch (err) {
    console.error('❌ Erro ao criar tabela orders:', err);
  } finally {
    if (conn) conn.release();
    pool.end();
  }
}

createOrdersTable();