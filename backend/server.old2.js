// ==========================================
// BACKEND ALEC UNLOCK - SERVIDOR EXPRESS
// ==========================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
// const bcryptjs = require('bcryptjs');
const mariadb = require('mariadb');
const path = require('path');

console.log('Requires loaded');

const app = express();

// ==================== POOL DE CONEXÃO ====================
const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0
});

console.log('Pool created');

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

console.log('Middleware loaded');

// Test route
app.get('/test', async (req, res) => {
  console.log('Test route called');
  let conn;
  try {
    conn = await pool.getConnection();
    res.send('test db ok');
  } catch (err) {
    console.error('DB error:', err);
    res.status(500).send('db error');
  } finally {
    if (conn) conn.release();
  }
});

// app.use(express.static(path.join(__dirname, '../')));

console.log('Static loaded');

// ==================== MERCADO PAGO ====================
// const mercadopago = require('mercadopago');
// mercadopago.configure({
//   access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN
// });

// ==================== HELPERS ====================
function normalizeEmail(email) {
  return email ? email.trim().toLowerCase() : null;
}

function normalizeCPF(cpf) {
  return cpf ? cpf.replace(/\D/g, '') : null;
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateCPF(cpf) {
  const cleaned = normalizeCPF(cpf);
  return cleaned && cleaned.length === 11;
}

console.log('Helpers loaded');

// ==================== ROTAS PÚBLICAS ====================

console.log('Routes start');

// ✅ GET - Listar todos os produtos
app.get('/api/products', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      'SELECT * FROM products ORDER BY popular DESC, created_at DESC'
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('❌ Erro ao buscar produtos:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar produtos' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Obter produto por ID
app.get('/api/products/:id', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      'SELECT * FROM products WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Produto não encontrado' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error('❌ Erro ao buscar produto:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar produto' });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== AUTENTICAÇÃO ====================

// ✅ POST - Registrar novo usuário
app.post('/api/auth/register', async (req, res) => {
  let conn;
  try {
    const { nome, email, cpf, telefone, senha } = req.body;

    // Validações
    if (!nome || !email || !senha) {
      return res.status(400).json({ 
        success: false, 
        message: 'Nome, email e senha são obrigatórios' 
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email inválido' 
      });
    }

    if (senha.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: 'Senha deve ter no mínimo 6 caracteres' 
      });
    }

    const normalizedEmail = normalizeEmail(email);
    const normalizedCPF = normalizeCPF(cpf);

    if (normalizedCPF && !validateCPF(normalizedCPF)) {
      return res.status(400).json({ 
        success: false, 
        message: 'CPF inválido' 
      });
    }

    conn = await pool.getConnection();

    // Verificar se email já existe
    const existingUser = await conn.query(
      'SELECT id FROM users WHERE email = ?',
      [normalizedEmail]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email já cadastrado' 
      });
    }

    // Verificar se CPF já existe
    if (normalizedCPF) {
      const existingCPF = await conn.query(
        'SELECT id FROM users WHERE cpf = ?',
        [normalizedCPF]
      );
      if (existingCPF.length > 0) {
        return res.status(400).json({ 
          success: false, 
          message: 'CPF já cadastrado' 
        });
      }
    }

    // Hash de senha
    // const hashedPassword = await bcryptjs.hash(senha, 10);
    const hashedPassword = senha;

    // Inserir usuário
    const result = await conn.query(
      'INSERT INTO users (nome, email, cpf, telefone, senha) VALUES (?, ?, ?, ?, ?)',
      [nome, normalizedEmail, normalizedCPF || null, telefone || null, hashedPassword]
    );

    res.json({ 
      success: true, 
      message: 'Usuário registrado com sucesso',
      user: {
        id: result.insertId,
        nome,
        email: normalizedEmail
      }
    });
  } catch (err) {
    console.error('❌ Erro ao registrar:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao registrar usuário' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ POST - Login
app.post('/api/auth/login', async (req, res) => {
  let conn;
  try {
    const { identifier, senha } = req.body;

    if (!identifier || !senha) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email/CPF e senha são obrigatórios' 
      });
    }

    conn = await pool.getConnection();

    let user;
    const normalizedIdentifier = normalizeEmail(identifier);

    // Tenta encontrar por email ou CPF
    if (validateEmail(normalizedIdentifier)) {
      const emailResult = await conn.query(
        'SELECT * FROM users WHERE email = ?',
        [normalizedIdentifier]
      );
      user = emailResult[0];
    } else {
      const cpfResult = await conn.query(
        'SELECT * FROM users WHERE cpf = ?',
        [normalizeCPF(identifier)]
      );
      user = cpfResult[0];
    }

    if (!user) {
      return res.status(400).json({ 
        success: false, 
        message: 'Usuário não encontrado' 
      });
    }

    // Verificar senha
    // const senhaValida = await bcryptjs.compare(senha, user.senha);
    const senhaValida = senha === user.senha;
    if (!senhaValida) {
      return res.status(400).json({ 
        success: false, 
        message: 'Senha incorreta' 
      });
    }

    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        cpf: user.cpf,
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
    console.error('❌ Erro ao fazer login:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao fazer login' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== USUÁRIO ====================

// ✅ GET - Obter perfil do usuário
app.get('/api/user/:userId', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      'SELECT id, nome, email, cpf, telefone, endereco, numero, complemento, bairro, cidade, estado, cep FROM users WHERE id = ?',
      [req.params.userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Usuário não encontrado' 
      });
    }

    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error('❌ Erro ao buscar perfil:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao buscar perfil' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ PUT - Atualizar perfil do usuário
app.put('/api/user/:userId', async (req, res) => {
  let conn;
  try {
    const { nome, telefone, endereco, numero, complemento, bairro, cidade, estado, cep } = req.body;
    const userId = req.params.userId;

    conn = await pool.getConnection();
    await conn.query(
      `UPDATE users SET 
        nome = ?, telefone = ?, endereco = ?, numero = ?, 
        complemento = ?, bairro = ?, cidade = ?, estado = ?, cep = ?
       WHERE id = ?`,
      [nome || null, telefone || null, endereco || null, numero || null,
       complemento || null, bairro || null, cidade || null, estado || null, cep || null, userId]
    );

    res.json({ 
      success: true, 
      message: 'Perfil atualizado com sucesso' 
    });
  } catch (err) {
    console.error('❌ Erro ao atualizar perfil:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao atualizar perfil' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== PAGAMENTO (MERCADO PAGO PIX) ====================

// ✅ POST - Criar pagamento PIX
app.post('/api/payment/create-pix', async (req, res) => {
  let conn;
  try {
    const { items, email, name, phone, userId, endereco, numero, complemento, bairro, cidade, estado, cep } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Nenhum item no pedido' 
      });
    }

    if (!email || !name) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email e nome são obrigatórios' 
      });
    }

    conn = await pool.getConnection();

    // Buscar produtos
    const productIds = items.map(item => parseInt(item.productId, 10)).filter(id => id > 0);
    if (productIds.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Produtos inválidos' 
      });
    }

    const placeholders = productIds.map(() => '?').join(',');
    const products = await conn.query(
      `SELECT * FROM products WHERE id IN (${placeholders})`,
      productIds
    );

    if (products.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Produtos não encontrados' 
      });
    }

    // Calcular total
    let totalAmount = 0;
    const productDescriptions = [];

    for (const item of items) {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        totalAmount += parseFloat(product.preco) * (item.quantity || 1);
        productDescriptions.push(`${product.nome} x${item.quantity || 1}`);
      }
    }

    if (totalAmount <= 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Total inválido' 
      });
    }

    // Criar pagamento no Mercado Pago
    const payment_data = {
      transaction_amount: totalAmount,
      description: productDescriptions.join(', ').substring(0, 255),
      payment_method_id: 'pix',
      payer: {
        email: email,
        first_name: name.split(' ')[0] || name,
        last_name: name.split(' ').slice(1).join(' ') || ''
      }
    };

    const payment = await mercadopago.payment.create(payment_data);
    const paymentId = payment.body?.id;
    const qrCode = payment.body?.point_of_interaction?.transaction_data?.qr_code;
    const qrCodeBase64 = payment.body?.point_of_interaction?.transaction_data?.qr_code_base64;

    if (!paymentId || !qrCode) {
      throw new Error('Dados PIX inválidos');
    }

    // Salvar pedido
    await conn.query(
      `INSERT INTO orders (
        user_id, product_name, quantity, price, total_amount, 
        name, email, phone, endereco, numero, complemento, 
        bairro, cidade, estado, cep, payment_method, payment_id, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId || null,
        productDescriptions.join(', '),
        items.length,
        totalAmount,
        totalAmount,
        name,
        email,
        phone || null,
        endereco || null,
        numero || null,
        complemento || null,
        bairro || null,
        cidade || null,
        estado || null,
        cep || null,
        'PIX',
        paymentId,
        'pending'
      ]
    );

    res.json({
      success: true,
      message: 'PIX gerado com sucesso',
      data: {
        payment_id: paymentId,
        qr_code: qrCode,
        qr_code_base64: qrCodeBase64,
        amount: totalAmount
      }
    });
  } catch (err) {
    console.error('❌ Erro ao criar pagamento:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao processar pagamento' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Verificar status do pagamento
app.get('/api/payment/check/:paymentId', async (req, res) => {
  let conn;
  try {
    const payment = await mercadopago.payment.get(req.params.paymentId);
    const status = payment.body?.status || 'pending';

    conn = await pool.getConnection();
    await conn.query(
      'UPDATE orders SET status = ? WHERE payment_id = ?',
      [status === 'approved' ? 'paid' : status, req.params.paymentId]
    );

    res.json({ 
      success: true, 
      status: status 
    });
  } catch (err) {
    console.error('❌ Erro ao verificar pagamento:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao verificar pagamento' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Listar pedidos do usuário
app.get('/api/orders/:userId', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const orders = await conn.query(
      'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.params.userId]
    );
    res.json({ success: true, data: orders });
  } catch (err) {
    console.error('❌ Erro ao buscar pedidos:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Erro ao buscar pedidos' 
    });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== INICIAR SERVIDOR ====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n✅ Servidor ALEC UNLOCK rodando na porta ${PORT}`);
  console.log(`📱 Acesse: http://localhost:${PORT}\n`);
});