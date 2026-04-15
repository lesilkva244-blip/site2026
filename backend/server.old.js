// server.js
const express = require('express');
const mariadb = require('mariadb');
const bcrypt = require('bcrypt');
const cors = require('cors');
const nodemailer = require('nodemailer');
const mercadopago = require('mercadopago');
const TelegramBot = require('node-telegram-bot-api');
const crypto = require('crypto');
require('dotenv').config();
console.log('🚀 Iniciando servidor...');

const app = express();

// ===== MIDDLEWARES =====
console.log('🔧 Configurando middlewares...');
app.use(cors());            // Permite requisições do frontend em outra porta
app.use(express.json());    // Permite receber JSON do frontend
console.log('✅ Middlewares configurados');

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function parseUserId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

// ===== CONFIGURAÇÕES =====
// Email
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Mercado Pago
if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) {
  console.error('❌ MERCADO_PAGO_ACCESS_TOKEN não configurado!');
}
mercadopago.configure({
  access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN
});
// Telegram
const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: false });

// ===== CONEXÃO COM MARIA DB =====
const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 10000
});

// Testa conexão inicial
pool.getConnection()
  .then(conn => {
    console.log('✅ Conectado ao MariaDB com sucesso!');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Erro ao conectar ao MariaDB:', err);
  });

// ===== ROTAS =====
console.log('📋 Registrando rotas...');

// Rota de teste
app.get('/', (req, res) => {
  console.log('➡️ GET / chamado');
  res.send('Backend rodando!');
});

// Lista de produtos do backend
app.get('/products', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const products = await conn.query(
      'SELECT id, categoria, nome, descricao AS `desc`, preco, icone AS icon, popular, novo, imagem FROM products ORDER BY id ASC'
    );
    res.json({ products });
  } catch (err) {
    console.error('❌ Erro ao buscar produtos:', err);
    res.status(500).json({ message: 'Erro ao buscar produtos' });
  } finally {
    if (conn) conn.release();
  }
});

app.put('/products/:id', async (req, res) => {
  const productId = req.params.id;
  const { categoria, nome, descricao, preco, icone, popular, novo, imagem } = req.body;

  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(
      'UPDATE products SET categoria = ?, nome = ?, descricao = ?, preco = ?, icone = ?, popular = ?, novo = ?, imagem = ? WHERE id = ?',
      [categoria || null, nome || null, descricao || null, preco || null, icone || null, popular ? 1 : 0, novo ? 1 : 0, imagem || null, productId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }

    res.json({ success: true, message: 'Produto atualizado com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao atualizar produto:', err);
    res.status(500).json({ message: 'Erro ao atualizar produto' });
  } finally {
    if (conn) conn.release();
  }
});

// Registrar usuário
app.post('/register', async (req, res) => {
  console.log('➡️ /register chamada', req.body);

  const { nome, email, cpf, idade, senha, telefone, endereco, numero, complemento, bairro, cidade, estado, cep } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!nome || !normalizedEmail || !senha) {
    console.log('❌ Campos obrigatórios faltando');
    return res.status(400).json({ message: 'Campos obrigatórios faltando' });
  }

  let conn;
  try {
    conn = await pool.getConnection();

    // Check if email already exists
    const existingUser = await conn.query('SELECT id FROM users WHERE LOWER(email) = ?', [normalizedEmail]);
    if (existingUser.length > 0) {
      console.log('❌ Email já cadastrado:', normalizedEmail);
      return res.status(409).json({ message: 'Email já cadastrado' });
    }

    const hashedPassword = await bcrypt.hash(senha, 10);

    const result = await conn.query(
      'INSERT INTO users (nome, email, cpf, idade, senha, telefone, endereco, numero, complemento, bairro, cidade, estado, cep) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [nome, normalizedEmail, cpf || null, idade || null, hashedPassword, telefone || null, endereco || null, numero || null, complemento || null, bairro || null, cidade || null, estado || null, cep || null]
    );

    console.log('✅ Usuário registrado com sucesso:', email);
    res.json({
      message: 'Usuário registrado com sucesso!',
      user: {
        id: result.insertId,
        nome,
        email: normalizedEmail,
        cpf: cpf || null,
        idade: idade || null,
        telefone: telefone || null,
        endereco: endereco || null,
        numero: numero || null,
        complemento: complemento || null,
        bairro: bairro || null,
        cidade: cidade || null,
        estado: estado || null,
        cep: cep || null
      }
    });
  } catch (err) {
    console.error('❌ Erro ao registrar usuário:', err);

    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ message: 'Email já cadastrado' });
    } else {
      res.status(500).json({ message: 'Erro no servidor' });
    }
  } finally {
    if (conn) conn.release();
  }
});

// Login usuário
app.post('/login', async (req, res) => {
  console.log('➡️ /login chamada', req.body);

  const { email, senha } = req.body;
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail || !senha) {
    console.log('❌ Campos obrigatórios faltando');
    return res.status(400).json({ message: 'Campos obrigatórios faltando' });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    let rows;

    // Check if input is email or CPF
    if (normalizedEmail.includes('@')) {
      // It's an email
      rows = await conn.query('SELECT * FROM users WHERE LOWER(email) = ?', [normalizedEmail]);
    } else {
      // Assume it's CPF
      rows = await conn.query('SELECT * FROM users WHERE cpf = ?', [normalizedEmail]);
    }

    if (rows.length === 0) {
      console.log('❌ Usuário não encontrado:', email);
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(senha, user.senha);

    if (!valid) {
      console.log('❌ Senha incorreta para:', email);
      return res.status(401).json({ message: 'Senha incorreta' });
    }

    console.log('✅ Login realizado com sucesso:', email);
    res.json({
      message: 'Login realizado com sucesso!',
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        idade: user.idade,
        telefone: user.telefone,
        endereco: user.endereco,
        numero: user.numero,
        complemento: user.complemento,
        bairro: user.bairro,
        cidade: user.cidade,
        estado: user.estado,
        cep: user.cep
      }
    });
  } catch (err) {
    console.error('❌ Erro no login:', err);
    res.status(500).json({ message: 'Erro no servidor' });
  } finally {
    if (conn) conn.release();
  }
});

app.get('/profile/:id', async (req, res) => {
  const userId = req.params.id;
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      'SELECT id, nome, email, cpf, idade, telefone, endereco, numero, complemento, bairro, cidade, estado, cep FROM users WHERE id = ?',
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    res.json({ user: rows[0] });
  } catch (err) {
    console.error('❌ Erro ao buscar perfil:', err);
    res.status(500).json({ message: 'Erro no servidor' });
  } finally {
    if (conn) conn.release();
  }
});

app.put('/profile/:id', async (req, res) => {
  const userId = req.params.id;
  const { nome, telefone, idade, endereco, numero, complemento, cpf, bairro, cidade, estado, cep } = req.body;

  if (!nome) {
    return res.status(400).json({ message: 'Nome obrigatório' });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(
      'UPDATE users SET nome = ?, telefone = ?, idade = ?, endereco = ?, numero = ?, complemento = ?, cpf = ?, bairro = ?, cidade = ?, estado = ?, cep = ? WHERE id = ?',
      [nome, telefone || null, idade || null, endereco || null, numero || null, complemento || null, cpf || null, bairro || null, cidade || null, estado || null, cep || null, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    res.json({ success: true, message: 'Perfil atualizado com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao atualizar perfil:', err);
    res.status(500).json({ success: false, message: 'Erro no servidor' });
  } finally {
    if (conn) conn.release();
  }
});

app.get('/orders', async (req, res) => {
  const userId = req.query.userId;
  if (!userId) {
    return res.status(400).json({ message: 'userId obrigatório' });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const orders = await conn.query(
      'SELECT id, product_name, quantity, price, total_amount, name, email, phone, endereco, numero, complemento, bairro, cidade, estado, cep, payment_method, status, created_at FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    res.json({ orders });
  } catch (err) {
    console.error('❌ Erro ao buscar pedidos:', err);
    res.status(500).json({ message: 'Erro no servidor' });
  } finally {
    if (conn) conn.release();
  }
});

app.post('/cancel-order', async (req, res) => {
  const { orderId, userId } = req.body;                             
  if (!orderId || !userId) {
    return res.status(400).json({ success: false, message: 'orderId e userId são obrigatórios' });
  }

  let conn;
  try {
    conn = await pool.getConnection();
    const result = await conn.query(
      'UPDATE orders SET status = ? WHERE id = ? AND user_id = ? AND status = ?',
      ['canceled', orderId, userId, 'pending']
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ success: false, message: 'Pedido não encontrado ou não pode ser cancelado' });
    }

    await bot.sendMessage(process.env.TELEGRAM_CHAT_ID, `Pedido cancelado:\nID: ${orderId}\nUsuário: ${userId}`);
    res.json({ success: true, message: 'Pedido cancelado com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao cancelar pedido:', err);
    res.status(500).json({ success: false, message: 'Erro no servidor' });
  } finally {
    if (conn) conn.release();
  }
});

app.post('/create-payment', async (req, res) => {
  const { items, product, quantity, name, email, phone, price, userId, endereco, numero, complemento, bairro, cidade, estado, cep } = req.body;
  const cleanedPhone = String(phone || '').replace(/\D/g, '');
  const normalizedEmail = normalizeEmail(email);
  const contactEmail = normalizedEmail || (cleanedPhone ? `${cleanedPhone}@aleccheckout.com` : '');
  const safeUserId = parseUserId(userId);

  let conn;
  let quantityValue = parseInt(quantity, 10) || 0;
  let totalAmount = parseFloat(price);
  let productName = product || '';

  try {
      if (Array.isArray(items) && items.length > 0) {
        const productIds = items
          .map(item => parseInt(item.productId, 10))
          .filter(id => Number.isSafeInteger(id) && id > 0);

      if (productIds.length === 0) {
        return res.status(400).json({ message: 'Itens de pagamento inválidos' });
      }

      const placeholders = productIds.map(() => '?').join(',');
      conn = await pool.getConnection();
      const rows = await conn.query(
        `SELECT id, nome, preco FROM products WHERE id IN (${placeholders})`,
        productIds
      );

      if (!rows || rows.length === 0) {
        return res.status(400).json({ message: 'Produtos não encontrados' });
      }

      const itemMap = new Map(rows.map(row => [Number(row.id), row]));
      totalAmount = 0;
      quantityValue = 0;
      const productDescriptions = [];

      for (const item of items) {
        const productData = itemMap.get(Number(item.productId));
        const quantityItem = parseInt(item.quantity, 10) || 0;
        if (!productData || quantityItem <= 0) {
          continue;
        }

        totalAmount += parseFloat(productData.preco) * quantityItem;
        quantityValue += quantityItem;
        productDescriptions.push(`${productData.nome} x${quantityItem}`);
      }

      if (quantityValue === 0 || totalAmount <= 0) {
        return res.status(400).json({ message: 'Itens de pagamento inválidos' });
      }

      productName = productDescriptions.join(', ');
    }

    // Check minimum amount for Mercado Pago (PIX minimum is 0.01)
    if (totalAmount < 0.01) {
      return res.status(400).json({ message: 'Valor mínimo para pagamento é R$ 0,01' });
    }

    const payer = {};
    if (normalizedEmail) {
      payer.email = normalizedEmail;
    }
    payer.first_name = name.split(' ')[0] || name;
    payer.last_name = name.split(' ').slice(1).join(' ') || '';

    const payment_data = {
      transaction_amount: totalAmount,
      description: `${productName} x${quantityValue}`.substring(0, 255),
      payment_method_id: 'pix',
      payer: payer
    };

    console.log('📄 Dados do pagamento:', payment_data);

    const payment = await mercadopago.payment.create(payment_data);
    const transactionData = payment.body?.point_of_interaction?.transaction_data || {};
    const qrCode = transactionData.qr_code || '';
    const qrCodeBase64 = transactionData.qr_code_base64 || null;
    const paymentId = payment.body?.id;

    if (!paymentId || !qrCode) {
      throw new Error('Dados PIX inválidos');
    }

    conn = await pool.getConnection();
    if (safeUserId) {
      await conn.query(
        'UPDATE users SET endereco = ?, numero = ?, complemento = ?, bairro = ?, cidade = ?, estado = ?, cep = ? WHERE id = ?',
        [endereco || null, numero || null, complemento || null, bairro || null, cidade || null, estado || null, cep || null, safeUserId]
      );
    }

    await conn.query(
      'INSERT INTO orders (user_id, product_name, quantity, price, total_amount, name, email, phone, endereco, numero, complemento, bairro, cidade, estado, cep, payment_method, payment_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [safeUserId, productName, quantityValue, totalAmount, totalAmount, name, contactEmail, phone || null, endereco || null, numero || null, complemento || null, bairro || null, cidade || null, estado || null, cep || null, 'PIX', paymentId, 'pending']
    );

    const telegramMessage = `💰 PIX GERADO - ALEC UNLOCK\n\n` +
      `📦 DETALHES DO PEDIDO:\n` +
      `• Produto: ${product}\n` +
      `• Quantidade: ${quantityValue}\n` +
      `• Total: R$ ${totalAmount.toFixed(2)}\n` +
      `• Forma de Pagamento: PIX\n` +
      `• Data/Hora: ${new Date().toLocaleString('pt-BR')}\n\n` +
      `👤 DADOS DO COMPRADOR:\n` +
      `• Nome: ${name}\n` +
      `• Email: ${contactEmail}\n` +
      `• Telefone: ${phone || 'Não informado'}\n` +
      `• Endereço: ${endereco || 'Não informado'} ${numero || ''}\n` +
      `• Bairro: ${bairro || 'Não informado'}\n` +
      `• Cidade/UF: ${cidade || '---'}/${estado || '---'}\n` +
      `• CEP: ${cep || 'Não informado'}\n` +
      `• Status: ⏳ PENDENTE\n\n` +
      `🔗 Payment ID: ${paymentId}\n` +
      `🚀 Aguardando confirmação do pagamento...`;

    try {
      await bot.sendMessage(process.env.TELEGRAM_CHAT_ID, telegramMessage);
    } catch (telegramError) {
      console.error('Erro ao enviar notificação Telegram:', telegramError);
    }

    res.json({
      qr_code: qrCode,
      qr_code_base64: qrCodeBase64,
      pix_code: qrCode,
      payment_id: paymentId
    });
  } catch (err) {
    console.error('❌ Erro Mercado Pago:', err.message || err);
    console.error('❌ Detalhes do erro:', err.response ? err.response.data : 'Sem resposta');
    let errorMessage = 'Sistema temporariamente indisponível. Tente novamente em alguns minutos.';
    if (err.message && err.message.includes('access_token')) {
      errorMessage = 'Erro de configuração do pagamento. Contate o suporte.';
    } else if (err.message && err.message.includes('rate limit')) {
      errorMessage = 'Muitos pagamentos simultâneos. Tente novamente em alguns minutos.';
    } else if (err.response && err.response.status === 401) {
      errorMessage = 'Token de acesso inválido. Contate o suporte.';
    } else if (err.response && err.response.status === 400) {
      errorMessage = 'Dados de pagamento inválidos. Verifique as informações.';
    }
    res.status(500).json({
      error: 'Erro ao processar pagamento',
      message: errorMessage,
      details: err.message
    });
  } finally {
    if (conn) conn.release();
  }
});

// Verificar status do pagamento
app.get('/check-payment/:id', async (req, res) => {
  const paymentId = req.params.id;
  let conn;

  try {
    const payment = await mercadopago.payment.get(paymentId);
    const status = payment.body.status || 'pending';

    if (status === 'approved') {
      conn = await pool.getConnection();
      const orders = await conn.query('SELECT * FROM orders WHERE payment_id = ?', [paymentId]);
      if (orders.length > 0) {
        const order = orders[0];
        if (order.status !== 'paid') {
          await conn.query('UPDATE orders SET status = ? WHERE payment_id = ?', ['paid', paymentId]);

          const dataHora = new Date().toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          });

          const telegramMessage = `🎉 PAGAMENTO APROVADO - ALEC UNLOCK\n\n` +
            `📦 DETALHES DO PEDIDO:\n` +
            `• ID do Pedido: ${order.id || 'N/A'}\n` +
            `• Produto: ${order.product_name}\n` +
            `• Quantidade: ${order.quantity}\n` +
            `• Valor Unitário: R$ ${parseFloat(order.price).toFixed(2)}\n` +
            `• Total: R$ ${parseFloat(order.total_amount).toFixed(2)}\n` +
            `• Forma de Pagamento: ${order.payment_method}\n` +
            `• Data/Hora: ${dataHora}\n\n` +
            `👤 DADOS DO COMPRADOR:\n` +
            `• Nome: ${order.name}\n` +
            `• Email: ${order.email}\n` +
            `• Telefone: ${order.phone || 'Não informado'}\n` +
            `• Status: ✅ APROVADO\n\n` +
            `💰 PAGAMENTO: PIX (Mercado Pago)\n` +
            `🔗 Payment ID: ${paymentId}\n\n` +
            `🚀 ALEC UNLOCK - Pedido confirmado com sucesso!`;

          try {
            await bot.sendMessage(process.env.TELEGRAM_CHAT_ID, telegramMessage);
            console.log('✅ Notificação Telegram enviada com sucesso');
          } catch (err) {
            console.error('❌ Erro ao enviar mensagem no Telegram:', err);
          }

          try {
            const emailHtml = `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 10px;">
                <div style="text-align: center; margin-bottom: 30px;">
                  <h1 style="margin: 0; font-size: 28px;">🎉 PAGAMENTO APROVADO!</h1>
                  <p style="margin: 10px 0 0 0; font-size: 16px;">Seu pedido foi confirmado com sucesso</p>
                </div>

                <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                  <h2 style="margin: 0 0 15px 0; color: #ffd700;">📦 Detalhes do Pedido</h2>
                  <p><strong>ID do Pedido:</strong> ${order.id || 'N/A'}</p>
                  <p><strong>Produto:</strong> ${order.product_name}</p>
                  <p><strong>Quantidade:</strong> ${order.quantity}</p>
                  <p><strong>Valor Unitário:</strong> R$ ${parseFloat(order.price).toFixed(2)}</p>
                  <p><strong>Total:</strong> R$ ${parseFloat(order.total_amount).toFixed(2)}</p>
                  <p><strong>Forma de Pagamento:</strong> ${order.payment_method}</p>
                  <p><strong>Data do Pagamento:</strong> ${new Date().toLocaleString('pt-BR')}</p>
                </div>

                <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                  <h2 style="margin: 0 0 15px 0; color: #ffd700;">👤 Dados do Comprador</h2>
                  <p><strong>Nome:</strong> ${order.name}</p>
                  <p><strong>Email:</strong> ${order.email}</p>
                  <p><strong>Telefone:</strong> ${order.phone || 'Não informado'}</p>
                </div>

                <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.3);">
                  <h3 style="margin: 0 0 10px 0; color: #ffd700;">🚀 ALEC UNLOCK</h3>
                  <p style="margin: 0; font-size: 14px;">Obrigado por escolher nossos produtos!</p>
                  <p style="margin: 5px 0 0 0; font-size: 12px;">Sua satisfação é nossa prioridade. Em breve entraremos em contato para mais detalhes.</p>
                </div>
              </div>
            `;

            await transporter.sendMail({
              from: `"ALEC UNLOCK" <${process.env.EMAIL_USER}>`,
              to: order.email,
              subject: '🎉 Pagamento Aprovado - Seu Pedido Está Confirmado!',
              html: emailHtml
            });
            console.log('✅ Email enviado com sucesso para:', order.email);
          } catch (err) {
            console.error('❌ Erro ao enviar email:', err);
          }
        }
      }
    }

    res.json({ status });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro ao verificar pagamento' });
  } finally {
    if (conn) conn.release();
  }
});

// ===== INICIA SERVIDOR =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});