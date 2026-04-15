const { pool } = require('../db');
const mercadopago = require('mercadopago');
require('dotenv').config();

mercadopago.configure({
  access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN
});

function mapMercadoPagoStatus(status) {
  const normalized = String(status || '').toLowerCase();
  if (normalized === 'approved') return 'approved';
  if (normalized === 'pending' || normalized === 'in_process' || normalized === 'in_process') return 'pending';
  if (normalized === 'rejected' || normalized === 'cancelled' || normalized === 'cancelled' || normalized === 'refunded') return 'canceled';
  return 'pending';
}

async function ensurePaymentsSchema() {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query(`
      CREATE TABLE IF NOT EXISTS pagamentos (
        id INT AUTO_INCREMENT PRIMARY KEY,
        payment_id VARCHAR(255) NOT NULL UNIQUE,
        usuario_id VARCHAR(255) NULL,
        valor DECIMAL(10,2) NOT NULL,
        status ENUM('pending', 'approved', 'canceled') NOT NULL DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        expires_at TIMESTAMP NULL
      )
    `);
    console.log('✅ Schema de pagamentos verificado/criado com sucesso');
  } catch (err) {
    console.error('❌ Erro ao assegurar schema de pagamentos:', err);
  } finally {
    if (conn) conn.release();
  }
}

async function savePaymentRecord({ paymentId, usuarioId, valor, status = 'pending', expiresAt = null }) {
  let conn;
  try {
    conn = await pool.getConnection();

    const existing = await conn.query('SELECT id FROM pagamentos WHERE payment_id = ?', [paymentId]);
    if (existing && existing.length > 0) {
      return existing[0];
    }

    const result = await conn.query(
      'INSERT INTO pagamentos (payment_id, usuario_id, valor, status, expires_at) VALUES (?, ?, ?, ?, ?)',
      [paymentId, usuarioId ? String(usuarioId) : null, parseFloat(valor), status, expiresAt]
    );

    return { id: result.insertId, payment_id: paymentId };
  } finally {
    if (conn) conn.release();
  }
}

async function createPagamento({ usuarioId, valor, payer, description }) {
  const payment_data = {
    transaction_amount: parseFloat(valor),
    description: description ? String(description).substring(0, 255) : 'Pagamento PIX',
    payment_method_id: 'pix',
    payer: payer || {}
  };

  const payment = await mercadopago.payment.create(payment_data);
  const paymentId = payment.body?.id;
  const qrCode = payment.body?.point_of_interaction?.transaction_data?.qr_code;
  const qrCodeBase64 = payment.body?.point_of_interaction?.transaction_data?.qr_code_base64;

  if (!paymentId || !qrCode) {
    throw new Error('Dados PIX inválidos do Mercado Pago');
  }

  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  await savePaymentRecord({
    paymentId,
    usuarioId,
    valor,
    status: 'pending',
    expiresAt
  });

  return {
    paymentId,
    qrCode,
    qrCodeBase64,
    amount: parseFloat(valor),
    expiresAt
  };
}

async function getPagamentoByPaymentId(paymentId) {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM pagamentos WHERE payment_id = ?', [paymentId]);
    return rows && rows.length > 0 ? rows[0] : null;
  } finally {
    if (conn) conn.release();
  }
}

async function getPaymentStatus(paymentId) {
  const pagamento = await getPagamentoByPaymentId(paymentId);
  return pagamento ? pagamento.status : null;
}

async function updatePaymentStatus(paymentId, status) {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query('UPDATE pagamentos SET status = ? WHERE payment_id = ?', [status, paymentId]);
  } finally {
    if (conn) conn.release();
  }
}

async function cancelExpiredPayments() {
  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(
      `UPDATE pagamentos SET status = 'canceled' WHERE status = 'pending' AND expires_at IS NOT NULL AND expires_at < NOW()`
    );

    if (result.affectedRows > 0) {
      console.log(`⏰ Canceladas ${result.affectedRows} transações expiradas`);
    }
    return result.affectedRows;
  } finally {
    if (conn) conn.release();
  }
}

async function getHistorico(usuarioId) {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      'SELECT payment_id, valor, status, created_at FROM pagamentos WHERE usuario_id = ? ORDER BY created_at DESC',
      [String(usuarioId)]
    );
    return rows.map(row => ({
      payment_id: row.payment_id,
      valor: parseFloat(row.valor),
      status: row.status,
      data: row.created_at
    }));
  } finally {
    if (conn) conn.release();
  }
}

async function syncPaymentStatus(paymentId) {
  if (!paymentId) {
    throw new Error('paymentId obrigatório');
  }

  const payment = await mercadopago.payment.get(paymentId);
  const status = mapMercadoPagoStatus(payment.body?.status || 'pending');

  await updatePaymentStatus(paymentId, status);
  await processPixRechargePayment(paymentId, status);

  return status;
}

async function processPixRechargePayment(paymentId, status) {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM pix_recharges WHERE payment_id = ?', [paymentId]);
    if (!rows || rows.length === 0) {
      return;
    }

    const recharge = rows[0];
    if (status === 'approved' && recharge.status !== 'confirmada') {
      await conn.query('UPDATE pix_recharges SET status = ?, confirmed_at = NOW() WHERE id = ?', ['confirmada', recharge.id]);
      await conn.query('UPDATE wallets SET saldo = saldo + ? WHERE user_id = ?', [recharge.valor, recharge.user_id]);
      const walletRows = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [recharge.user_id]);
      const saldoNovo = walletRows[0]?.saldo || 0;
      const saldoAnterior = saldoNovo - recharge.valor;
      await conn.query(
        `INSERT INTO wallet_transactions 
          (user_id, tipo, valor, descricao, reference_id, status, saldo_anterior, saldo_novo) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [recharge.user_id, 'recarga', recharge.valor, 'Recarga PIX confirmada', recharge.id, 'completed', saldoAnterior, saldoNovo]
      );
    }

    if (status === 'canceled' && recharge.status === 'pendente') {
      await conn.query('UPDATE pix_recharges SET status = ? WHERE id = ?', ['cancelada', recharge.id]);
    }
  } finally {
    if (conn) conn.release();
  }
}

module.exports = {
  ensurePaymentsSchema,
  createPagamento,
  savePaymentRecord,
  getPagamentoByPaymentId,
  getPaymentStatus,
  getHistorico,
  cancelExpiredPayments,
  syncPaymentStatus
};
