// ==========================================
// SCRIPT PARA RESETAR TEMA PARA AZUL
// ==========================================

require('dotenv').config();
const { pool } = require('./db');

async function resetThemeToBlue() {
  let connection;

  try {
    connection = await pool.getConnection();

    console.log('🔄 Resetando tema para azul...');

    const blueTheme = {
      primary: '#2563eb',
      primaryDark: '#1d4ed8',
      accent: '#3b82f6',
      background: '#e8f4ff',
      buttonText: '#ffffff'
    };

    await connection.query(`
      UPDATE settings
      SET value = ?
      WHERE name = 'theme'
    `, [JSON.stringify(blueTheme)]);

    const [rows] = await connection.query(`
      SELECT value FROM settings WHERE name = 'theme'
    `);

    console.log('✅ Tema resetado para azul no banco de dados!');
    console.log('🎨 Cores aplicadas:');
    console.log(`   Primária: ${blueTheme.primary}`);
    console.log(`   Secundária: ${blueTheme.accent}`);
    console.log(`   Fundo: ${blueTheme.background}`);
    console.log(`   Texto botão: ${blueTheme.buttonText}`);
    console.log('📌 Linha atualizada:', rows[0] ? rows[0].value : 'não encontrada');

  } catch (error) {
    console.error('❌ Erro ao resetar tema:', error);
  } finally {
    if (connection) {
      connection.release();
    }
  }
}

resetThemeToBlue();