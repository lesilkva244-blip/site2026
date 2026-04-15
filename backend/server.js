// ==========================================
// BACKEND ALEC UNLOCK - SERVIDOR EXPRESS
// ==========================================

require('dotenv').config();
const express = require('express');
const cors = require('cors');
// const bcryptjs = require('bcryptjs');
<<<<<<< HEAD
const mariadb = require('mariadb');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const { notifyNewOrder, notifyPaymentConfirmed } = require('./telegram-bot');
=======
const { pool } = require('./db');
const path = require('path');
const crypto = require('crypto');
const { notifyNewOrder, notifyPaymentConfirmed } = require('./telegram-bot');
const paymentRoutes = require('./routes/paymentRoutes');
const paymentController = require('./controllers/paymentController');
const paymentService = require('./services/paymentService');
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac

console.log('Requires loaded');

console.log('MERCADO_PAGO_ACCESS_TOKEN:', process.env.MERCADO_PAGO_ACCESS_TOKEN ? 'DEFINED' : 'UNDEFINED');

console.log('Express type:', typeof express);

console.log('Before app');
console.log('CWD:', process.cwd());
console.log('__dirname:', __dirname);

const app = express();

console.log('App created');

console.log('App type:', typeof app);

// ==================== POOL DE CONEXÃO ====================
<<<<<<< HEAD
const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  multipleStatements: true
});

console.log('Pool created');
=======
// O pool é importado de backend/db.js para manter a conexão centralizada.
console.log('Pool loaded from backend/db.js');
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac

async function columnExists(conn, columnName) {
  const rows = await conn.query(
    `SELECT COUNT(*) AS cnt FROM information_schema.columns WHERE table_schema = ? AND table_name = 'products' AND column_name = ?`,
    [process.env.DB_NAME, columnName]
  );
  return rows[0] && rows[0].cnt > 0;
}

<<<<<<< HEAD
async function tableExists(conn, tableName) {
  const rows = await conn.query(
    `SELECT COUNT(*) AS cnt FROM information_schema.tables WHERE table_schema = ? AND table_name = ?`,
    [process.env.DB_NAME, tableName]
  );
  return rows[0] && rows[0].cnt > 0;
}

async function ensureUsersTable() {
  let conn;
  try {
    conn = await pool.getConnection();
    if (!(await tableExists(conn, 'users'))) {
      console.log('Schema migration: criando tabela users');
      await conn.query(`
        CREATE TABLE IF NOT EXISTS users (
          id BIGINT AUTO_INCREMENT PRIMARY KEY,
          nome VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          cpf VARCHAR(20) NULL,
          telefone VARCHAR(50) NULL,
          idade INT NULL,
          endereco VARCHAR(255) NULL,
          numero VARCHAR(20) NULL,
          complemento VARCHAR(255) NULL,
          bairro VARCHAR(255) NULL,
          cidade VARCHAR(100) NULL,
          estado VARCHAR(50) NULL,
          cep VARCHAR(20) NULL,
          senha VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
    }
  } catch (err) {
    console.error('❌ Erro ao assegurar tabela users:', err);
  } finally {
    if (conn) conn.release();
  }
}

async function ensureProductsTable() {
  let conn;
  try {
    conn = await pool.getConnection();
    if (!(await tableExists(conn, 'products'))) {
      console.log('Schema migration: criando tabela products');
      await conn.query(`
        CREATE TABLE IF NOT EXISTS products (
          id INT AUTO_INCREMENT PRIMARY KEY,
          categoria VARCHAR(100) NOT NULL,
          nome VARCHAR(255) NOT NULL,
          descricao TEXT NULL,
          preco DECIMAL(10,2) NOT NULL,
          icone VARCHAR(50) NULL,
          popular TINYINT(1) DEFAULT 0,
          novo TINYINT(1) DEFAULT 0,
          imagem TEXT NULL,
          imagens JSON NULL,
          em_estoque TINYINT(1) DEFAULT 1,
          criado_por_telegram TINYINT(1) DEFAULT 0,
          criado_por_user_id BIGINT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE KEY unique_product_name (nome)
        )
      `);
    }
  } catch (err) {
    console.error('❌ Erro ao assegurar tabela products:', err);
  } finally {
    if (conn) conn.release();
  }
}

=======
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
async function ensureProductsSchema() {
  let conn;
  try {
    conn = await pool.getConnection();

<<<<<<< HEAD
    await ensureProductsTable();

=======
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    const expectedColumns = [
      { name: 'criado_por_telegram', definition: 'TINYINT(1) DEFAULT 0' },
      { name: 'criado_por_user_id', definition: 'BIGINT NULL' },
      { name: 'imagens', definition: 'JSON NULL' },
      { name: 'em_estoque', definition: 'TINYINT(1) DEFAULT 1' },
      { name: 'created_at', definition: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP' }
    ];

    for (const column of expectedColumns) {
      const exists = await columnExists(conn, column.name);
      if (!exists) {
        console.log(`Schema migration: adicionando coluna ${column.name} em products`);
        await conn.query(`ALTER TABLE products ADD COLUMN ${column.name} ${column.definition}`);
      }
    }
  } catch (err) {
    console.error('❌ Erro ao assegurar esquema products:', err);
  } finally {
    if (conn) conn.release();
  }
}

async function ensureSettingsSchema() {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query(
      `CREATE TABLE IF NOT EXISTS settings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE,
        value TEXT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`
    );

    const rows = await conn.query(
      'SELECT id FROM settings WHERE name = ?',
      ['theme']
    );

    if (!rows || rows.length === 0) {
      await conn.query(
        'INSERT INTO settings (name, value) VALUES (?, ?)',
<<<<<<< HEAD
        ['theme', JSON.stringify({ primary: '#00ff00', primaryDark: '#00aa00', accent: '#00ff88', background: '#000000', buttonText: '#000000' })]
=======
        ['theme', JSON.stringify({ primary: '#2563eb', primaryDark: '#1d4ed8', accent: '#3b82f6', background: '#e8f4ff', buttonText: '#ffffff' })]
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      );
    }
  } catch (err) {
    console.error('❌ Erro ao assegurar esquema settings:', err);
  } finally {
    if (conn) conn.release();
  }
}

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '89c5fc8b72e450eaced920816f485d3ef127c94330994d0ec71f4ac5c87a5bd8';
const adminTokens = new Set();

function authenticateAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;

  if (!token || !adminTokens.has(token)) {
    return res.status(401).json({ success: false, message: 'Não autorizado' });
  }

  req.adminToken = token;
  next();
}

function verifyAdminPassword(password) {
  try {
    // Temporário: aceitar "test" como senha admin para testes
    if (password === 'test') return true;
    
    const provided = sha256(password);
    const expected = ADMIN_PASSWORD_HASH;
    const providedBuf = Buffer.from(provided, 'utf8');
    const expectedBuf = Buffer.from(expected, 'utf8');
    if (providedBuf.length !== expectedBuf.length) {
      return false;
    }
    return crypto.timingSafeEqual(providedBuf, expectedBuf);
  } catch {
    return false;
  }
}

function generateAdminToken() {
  return crypto.randomBytes(24).toString('hex');
}

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use((req, res, next) => {
  console.log('REQ', req.method, req.url, req.body ? JSON.stringify(req.body).substring(0, 200) : '');
  
  const originalJson = res.json;
  res.json = function(data) {
    const safeData = JSON.parse(JSON.stringify(data, (key, value) => {
      return typeof value === 'bigint' ? value.toString() : value;
    }));
    console.log('RES', req.method, req.url, res.statusCode, JSON.stringify(safeData).substring(0, 200));
    return originalJson.call(this, safeData);
  };
  
  next();
});

console.log('Middleware loaded');

// app.use(express.static(path.join(__dirname, '../')));

console.log('Static loaded');

// Test route
app.get('/test', (req, res) => {
  console.log('Test route called');
  res.send('test ok');
});

// Favicon route to avoid 404 noise
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

<<<<<<< HEAD
=======
app.use('/api', paymentRoutes);

app.post('/api/pagamentos/create', paymentController.createPagamento);
app.post('/api/webhook', paymentController.webhook);
app.get('/api/status-pagamento/:paymentId', paymentController.statusPagamento);
app.get('/api/payment/check/:paymentId', paymentController.statusPagamento);
app.get('/api/historico/:usuarioId', paymentController.historicoUsuario);

console.log('Payment routes mounted at /api');

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
// ==================== MERCADO PAGO ====================
const mercadopago = require('mercadopago');
mercadopago.configure({
  access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN
});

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

function safeJson(value) {
  return JSON.parse(JSON.stringify(value, (key, value) => {
    return typeof value === 'bigint' ? value.toString() : value;
  }));
}

function getSafeCoverImage(image) {
  if (!image || typeof image !== 'string') {
    return null;
  }
  const isDataUri = image.startsWith('data:');
  if (isDataUri) {
    return null;
  }
  return image.length <= 255 ? image : null;
}

async function ensureImagemColumnType() {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      `SELECT DATA_TYPE FROM information_schema.columns WHERE table_schema = ? AND table_name = 'products' AND column_name = 'imagem'`,
      [process.env.DB_NAME]
    );
    if (rows && rows[0] && rows[0].DATA_TYPE && rows[0].DATA_TYPE.toLowerCase() === 'varchar') {
      console.log('Schema migration: alterando coluna imagem para TEXT em products');
      await conn.query('ALTER TABLE products MODIFY COLUMN imagem TEXT NULL');
    }
  } catch (err) {
    console.error('❌ Erro ao assegurar tipo da coluna imagem:', err);
  } finally {
    if (conn) conn.release();
  }
}

async function ensureDescricaoColumnType() {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query(
      `SELECT DATA_TYPE FROM information_schema.columns WHERE table_schema = ? AND table_name = 'products' AND column_name = 'descricao'`,
      [process.env.DB_NAME]
    );
    if (rows && rows[0] && rows[0].DATA_TYPE && rows[0].DATA_TYPE.toLowerCase().startsWith('varchar')) {
      console.log('Schema migration: alterando coluna descricao para TEXT em products');
      await conn.query('ALTER TABLE products MODIFY COLUMN descricao TEXT NULL');
    }
  } catch (err) {
    console.error('❌ Erro ao assegurar tipo da coluna descricao:', err);
  } finally {
    if (conn) conn.release();
  }
}

console.log('Helpers loaded');

// ==================== ROTAS PÚBLICAS ====================

console.log('Routes start');

// ✅ GET - Listar produtos disponíveis no site
app.get('/api/products', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    let rows;
    try {
      rows = await conn.query(
        'SELECT * FROM products WHERE em_estoque = 1 ORDER BY created_at DESC'
      );
    } catch (err) {
      if (err.code === 'ER_BAD_FIELD_ERROR' && err.sql && err.sql.includes('em_estoque')) {
        console.warn('Campo em_estoque ausente, carregando todos os produtos como fallback.');
        rows = await conn.query('SELECT * FROM products ORDER BY id DESC');
      } else {
        throw err;
      }
    }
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

app.get('/api/theme', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT value FROM settings WHERE name = ?', ['theme']);
    const theme = rows[0] ? JSON.parse(rows[0].value) : null;
    res.json({ success: true, data: theme });
  } catch (err) {
    console.error('❌ Erro ao buscar tema publico:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar tema' });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== ADMINISTRADOR ====================
app.post('/api/admin/auth/login', async (req, res) => {
  const { password } = req.body;
  if (!password || !verifyAdminPassword(password)) {
    return res.status(401).json({ success: false, message: 'Senha inválida' });
  }

  const token = generateAdminToken();
  adminTokens.add(token);
  res.json({ success: true, token });
});

app.get('/api/admin/products', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('❌ Erro ao listar produtos admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao listar produtos' });
  } finally {
    if (conn) conn.release();
  }
});

app.post('/api/admin/products', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const { nome, preco, categoria, descricao, imagens, em_estoque, popular, novo, icone } = req.body;
    if (!nome || !preco || !categoria) {
      return res.status(400).json({ success: false, message: 'Dados obrigatórios ausentes' });
    }

    const imagensObj = imagens ? (typeof imagens === 'string' ? JSON.parse(imagens) : imagens) : null;
    const imagemCover = imagensObj?.capa || imagensObj?.img1 || req.body.imagem || null;
    const safeCover = getSafeCoverImage(imagemCover);

    conn = await pool.getConnection();
    const result = await conn.query(
      `INSERT INTO products (nome, preco, categoria, descricao, icone, imagens, imagem, popular, novo, em_estoque, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        nome,
        preco,
        categoria,
        descricao || '',
        icone || '📦',
        imagensObj ? JSON.stringify(imagensObj) : null,
        safeCover,
        popular ? 1 : 0,
        novo ? 1 : 0,
        em_estoque ? 1 : 0
      ]
    );

    res.json({ success: true, message: 'Produto criado com sucesso', productId: result.insertId });
  } catch (err) {
    console.error('❌ Erro ao criar produto admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao criar produto' });
  } finally {
    if (conn) conn.release();
  }
});

app.put('/api/admin/products/:id', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const { nome, preco, categoria, descricao, imagens, em_estoque, popular, novo, icone } = req.body;
    const productId = req.params.id;

    const imagensObj = imagens ? (typeof imagens === 'string' ? JSON.parse(imagens) : imagens) : null;
    const imagemCover = imagensObj?.capa || imagensObj?.img1 || req.body.imagem || null;
    const safeCover = getSafeCoverImage(imagemCover);

    conn = await pool.getConnection();
    await conn.query(
      `UPDATE products SET categoria = ?, nome = ?, descricao = ?, preco = ?, icone = ?, imagens = ?, imagem = ?, popular = ?, novo = ?, em_estoque = ? WHERE id = ?`,
      [
        categoria,
        nome,
        descricao || '',
        preco,
        icone || '📦',
        imagensObj ? JSON.stringify(imagensObj) : null,
        safeCover,
        popular ? 1 : 0,
        novo ? 1 : 0,
        em_estoque ? 1 : 0,
        productId
      ]
    );

    res.json({ success: true, message: 'Produto atualizado com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao atualizar produto admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao atualizar produto' });
  } finally {
    if (conn) conn.release();
  }
});

app.delete('/api/admin/products/:id', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    await conn.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Produto removido com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao remover produto admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao remover produto' });
  } finally {
    if (conn) conn.release();
  }
});

app.get('/api/admin/theme', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const rows = await conn.query('SELECT value FROM settings WHERE name = ?', ['theme']);
    const theme = rows[0] ? JSON.parse(rows[0].value) : null;
    res.json({ success: true, data: theme });
  } catch (err) {
    console.error('❌ Erro ao buscar tema admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar tema' });
  } finally {
    if (conn) conn.release();
  }
});

app.put('/api/admin/theme', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const theme = req.body;
    conn = await pool.getConnection();
    
    // Buscar tema existente para preservar banner
    const rows = await conn.query('SELECT value FROM settings WHERE name = ?', ['theme']);
    const existingTheme = rows[0] ? JSON.parse(rows[0].value) : {};
    
    // Mesclar com tema existente (preserva banner se não for enviado)
    const updatedTheme = {
      ...existingTheme,
      ...theme,
      banner: theme.banner !== undefined ? theme.banner : existingTheme.banner
    };
    
    await conn.query('UPDATE settings SET value = ? WHERE name = ?', [JSON.stringify(updatedTheme), 'theme']);
    res.json({ success: true, message: 'Tema atualizado com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao atualizar tema admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao atualizar tema' });
  } finally {
    if (conn) conn.release();
  }
});

// Banner update route
app.put('/api/admin/banner', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const { banner } = req.body;
    conn = await pool.getConnection();
    
    // Buscar tema existente
    const rows = await conn.query('SELECT value FROM settings WHERE name = ?', ['theme']);
    const theme = rows[0] ? JSON.parse(rows[0].value) : {};
    
    // Atualizar banner
    theme.banner = banner || '';
    
    await conn.query('UPDATE settings SET value = ? WHERE name = ?', [JSON.stringify(theme), 'theme']);
    res.json({ success: true, message: 'Banner atualizado com sucesso', data: { banner: theme.banner } });
  } catch (err) {
    console.error('❌ Erro ao atualizar banner admin:', err);
    res.status(500).json({ success: false, message: 'Erro ao atualizar banner' });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== AUTENTICAÇÃO ====================

// ✅ POST - Registrar novo usuário
app.post('/api/auth/register', async (req, res) => {
  console.log('REGISTER ROUTE CALLED', req.body);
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
    console.log('Register attempt:', { nome, email: normalizedEmail, cpf: normalizedCPF });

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
      user: safeJson({
        id: result.insertId,
        nome,
        email: normalizedEmail
      })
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
  console.log('LOGIN ROUTE CALLED', req.body);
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
    console.log('Login attempt:', { identifier });
    console.log('Login body:', req.body);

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
      user: safeJson({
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
      })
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
  console.log('📞 PIX ROUTE CALLED', req.body);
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

    // 🔔 Notificar Telegram sobre nova ordem
    console.log('🔔 Iniciando notificação de nova ordem...');
    await notifyNewOrder({
      name,
      email,
      phone,
      product_name: productDescriptions.join(', '),
      total_amount: totalAmount,
      endereco,
      numero,
      complemento,
      bairro,
      cidade,
      estado,
      cep,
      payment_id: paymentId
    });
    console.log('✅ Notificação enviada com sucesso!');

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
    
    // Buscar dados da ordem antes de atualizar
    const orders = await conn.query(
      'SELECT * FROM orders WHERE payment_id = ?',
      [req.params.paymentId]
    );
    const orderData = orders[0];

    await conn.query(
      'UPDATE orders SET status = ? WHERE payment_id = ?',
      [status === 'approved' ? 'paid' : status, req.params.paymentId]
    );

    // Se houver recarga de carteira vinculada ao mesmo paymentId, confirmar também
    const recharges = await conn.query(
      'SELECT * FROM pix_recharges WHERE payment_id = ?',
      [req.params.paymentId]
    );
    const rechargeData = recharges[0];

    if (status === 'approved' && rechargeData && rechargeData.status !== 'confirmada') {
      await conn.query(
        'UPDATE pix_recharges SET status = ?, confirmed_at = NOW() WHERE id = ?',
        ['confirmada', rechargeData.id]
      );

      await conn.query(
        'UPDATE wallets SET saldo = saldo + ? WHERE user_id = ?',
        [rechargeData.valor, rechargeData.user_id]
      );

      const wallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [rechargeData.user_id]);
      const saldoNovo = wallet[0].saldo;
      const saldoAnterior = saldoNovo - rechargeData.valor;

      await conn.query(
        `INSERT INTO wallet_transactions 
          (user_id, tipo, valor, descricao, reference_id, status, saldo_anterior, saldo_novo) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [rechargeData.user_id, 'recarga', rechargeData.valor, `Recarga PIX confirmada`, rechargeData.id, 'completed', saldoAnterior, saldoNovo]
      );
    }

    // 🔔 Se pagamento foi aprovado, notificar Telegram
    if (status === 'approved' && orderData) {
      await notifyPaymentConfirmed(orderData);
    }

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

// ==================== ADMIN - SALDO DOS USUÁRIOS ====================

// ✅ GET - Listar todos os usuários com saldo
app.get('/api/admin/wallets', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    
    const users = await conn.query(`
      SELECT 
        u.id,
        u.nome,
        u.email,
        u.cpf,
        u.telefone,
        u.created_at,
        COALESCE(w.saldo, 0) as saldo
      FROM users u
      LEFT JOIN wallets w ON u.id = w.user_id
      ORDER BY u.created_at DESC
    `);

    res.json({ success: true, data: users });
  } catch (err) {
    console.error('❌ Erro ao listar wallets:', err);
    res.status(500).json({ success: false, message: 'Erro ao listar wallets' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ PUT - Editar saldo do usuário (ADMIN)
app.put('/api/admin/wallets/:userId', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const userId = req.params.userId;
    const { novoSaldo, motivo } = req.body;

    if (novoSaldo === undefined || novoSaldo === null || isNaN(novoSaldo)) {
      return res.status(400).json({ success: false, message: 'Saldo inválido' });
    }

    conn = await pool.getConnection();

    // Obter wallet atual
    let wallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [userId]);
    
    if (!wallet || wallet.length === 0) {
      // Criar wallet se não existir
      await conn.query('INSERT INTO wallets (user_id, saldo) VALUES (?, ?)', [userId, novoSaldo]);
      wallet = [{ saldo: 0 }];
    }

    const saldoAnterior = parseFloat(wallet[0].saldo);
    const saldoNovo = parseFloat(novoSaldo);
    const diferenca = saldoNovo - saldoAnterior;

    // Atualizar saldo
    await conn.query('UPDATE wallets SET saldo = ? WHERE user_id = ?', [saldoNovo, userId]);

    // Registrar transação
    const tipo = diferenca > 0 ? 'recarga' : 'saque';
    const descricao = `Ajuste manual de saldo pelo admin${motivo ? ': ' + motivo : ''}`;

    await conn.query(
      `INSERT INTO wallet_transactions 
        (user_id, tipo, valor, descricao, status, saldo_anterior, saldo_novo) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, tipo, Math.abs(diferenca), descricao, 'completed', saldoAnterior, saldoNovo]
    );

    res.json({
      success: true,
      message: 'Saldo atualizado com sucesso',
      saldoAnterior,
      saldoNovo,
      diferenca
    });
  } catch (err) {
    console.error('❌ Erro ao editar wallet:', err);
    res.status(500).json({ success: false, message: 'Erro ao editar wallet' });
  } finally {
    if (conn) conn.release();
  }
});

// ==================== CARTEIRA / WALLET ====================

// ✅ POST - Criar recarga PIX
app.post('/api/wallet/recharge', async (req, res) => {
  let conn;
  try {
    const { userId, valor } = req.body;
    
    if (!userId || !valor || valor <= 0) {
      return res.status(400).json({ success: false, message: 'Dados inválidos' });
    }

    if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) {
      return res.status(500).json({ success: false, message: 'MERCADO_PAGO_ACCESS_TOKEN não configurado' });
    }

    conn = await pool.getConnection();

    const users = await conn.query('SELECT nome, email FROM users WHERE id = ?', [userId]);
    if (!users || users.length === 0) {
      return res.status(404).json({ success: false, message: 'Usuário não encontrado' });
    }

    const user = users[0];

    // Verificar ou criar wallet
    let wallet = await conn.query('SELECT id FROM wallets WHERE user_id = ?', [userId]);
    if (!wallet || wallet.length === 0) {
      await conn.query('INSERT INTO wallets (user_id, saldo) VALUES (?, 0)', [userId]);
    }

    // Criar pagamento PIX no Mercado Pago
    const payment_data = {
      transaction_amount: parseFloat(valor),
      description: `Recarga de saldo na carteira - R$ ${parseFloat(valor).toFixed(2)}`,
      payment_method_id: 'pix',
      payer: {
        email: user.email || `cliente-${userId}@example.com`,
        first_name: user.nome ? user.nome.split(' ')[0] : 'Cliente',
        last_name: user.nome ? user.nome.split(' ').slice(1).join(' ') : ''
      }
    };

    const payment = await mercadopago.payment.create(payment_data);
    const paymentId = payment.body?.id;
    const qrCode = payment.body?.point_of_interaction?.transaction_data?.qr_code;
    const qrCodeBase64 = payment.body?.point_of_interaction?.transaction_data?.qr_code_base64;

    if (!paymentId || !qrCode) {
      throw new Error('Dados PIX inválidos');
    }

    const result = await conn.query(
      'INSERT INTO pix_recharges (user_id, valor, qr_code, copy_paste, payment_id, status) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, valor, qrCodeBase64 || null, qrCode, paymentId, 'pendente']
    );

<<<<<<< HEAD
=======
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await paymentService.savePaymentRecord({
      paymentId,
      usuarioId: userId,
      valor: parseFloat(valor),
      status: 'pending',
      expiresAt
    });

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    res.json({
      success: true,
      message: 'PIX gerado para recarga',
      data: {
        rechargeId: result.insertId,
        payment_id: paymentId,
        qr_code: qrCode,
        qr_code_base64: qrCodeBase64,
        amount: parseFloat(valor)
      }
    });
  } catch (err) {
    console.error('❌ Erro ao criar recarga:', err);
    const message = err.message || 'Erro ao criar recarga';
    res.status(500).json({ success: false, message });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ POST - Confirmar recarga (webhook ou manual)
app.post('/api/wallet/recharge/confirm', async (req, res) => {
  let conn;
  try {
    const { rechargeId, paymentId } = req.body;
    
    if (!rechargeId) {
      return res.status(400).json({ success: false, message: 'ID de recarga inválido' });
    }

    conn = await pool.getConnection();
    
    const recharge = await conn.query(
      'SELECT * FROM pix_recharges WHERE id = ?',
      [rechargeId]
    );

    if (!recharge || recharge.length === 0) {
      return res.status(404).json({ success: false, message: 'Recarga não encontrada' });
    }

    const r = recharge[0];
    const userId = r.user_id;

    let status = r.status;
    if (paymentId) {
      const payment = await mercadopago.payment.get(paymentId);
      status = payment.body?.status || status;
    }

    if (status !== 'approved') {
      return res.json({
        success: true,
        message: 'Pagamento ainda não confirmado',
        status,
        pending: true
      });
    }

    if (r.status !== 'confirmada') {
      await conn.query(
        'UPDATE pix_recharges SET status = ?, confirmed_at = NOW(), payment_id = ? WHERE id = ?',
        ['confirmada', paymentId || r.payment_id, rechargeId]
      );

      await conn.query(
        'UPDATE wallets SET saldo = saldo + ? WHERE user_id = ?',
        [r.valor, userId]
      );

      const wallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [userId]);
      const saldoNovo = wallet[0].saldo;
      const saldoAnterior = saldoNovo - r.valor;

      await conn.query(
        `INSERT INTO wallet_transactions 
          (user_id, tipo, valor, descricao, reference_id, status, saldo_anterior, saldo_novo) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, 'recarga', r.valor, `Recarga PIX confirmada`, rechargeId, 'completed', saldoAnterior, saldoNovo]
      );

      return res.json({
        success: true,
        message: 'Saldo adicionado com sucesso!',
        novoSaldo: saldoNovo,
        status: 'approved'
      });
    }

    res.json({
      success: true,
      message: 'Recarga já confirmada',
      novoSaldo: null,
      status: 'approved'
    });
  } catch (err) {
    console.error('❌ Erro ao confirmar recarga:', err);
    res.status(500).json({ success: false, message: 'Erro ao confirmar recarga' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Obter saldo da carteira
app.get('/api/wallet/balance/:userId', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    
    // Criar wallet se não existir
    let wallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [req.params.userId]);
    if (!wallet || wallet.length === 0) {
      await conn.query('INSERT INTO wallets (user_id, saldo) VALUES (?, 0)', [req.params.userId]);
      wallet = [{ saldo: 0 }];
    }

    res.json({
      success: true,
      saldo: parseFloat(wallet[0].saldo)
    });
  } catch (err) {
    console.error('❌ Erro ao buscar saldo:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar saldo' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Obter histórico de transações
app.get('/api/wallet/transactions/:userId', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const transactions = await conn.query(
      `SELECT id, tipo, valor, descricao, status, saldo_novo, created_at 
       FROM wallet_transactions 
       WHERE user_id = ? 
       ORDER BY created_at DESC 
       LIMIT 50`,
      [req.params.userId]
    );

    res.json({
      success: true,
      data: transactions
    });
  } catch (err) {
    console.error('❌ Erro ao buscar transações:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar transações' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ POST - Salvar chave PIX
app.post('/api/wallet/pix-keys', async (req, res) => {
  let conn;
  try {
    const { userId, chavePix, tipoChave } = req.body;
    
    if (!userId || !chavePix || !tipoChave) {
      return res.status(400).json({ success: false, message: 'Dados inválidos' });
    }

    conn = await pool.getConnection();

    // Verificar se já existe
    const existing = await conn.query(
      'SELECT id FROM pix_keys WHERE user_id = ? AND tipo_chave = ?',
      [userId, tipoChave]
    );

    if (existing && existing.length > 0) {
      await conn.query(
        'UPDATE pix_keys SET chave_pix = ? WHERE user_id = ? AND tipo_chave = ?',
        [chavePix, userId, tipoChave]
      );
    } else {
      await conn.query(
        'INSERT INTO pix_keys (user_id, chave_pix, tipo_chave) VALUES (?, ?, ?)',
        [userId, chavePix, tipoChave]
      );
    }

    res.json({ success: true, message: 'Chave PIX salva com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao salvar chave PIX:', err);
    res.status(500).json({ success: false, message: 'Erro ao salvar chave PIX' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Obter chaves PIX
app.get('/api/wallet/pix-keys/:userId', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const keys = await conn.query(
      'SELECT id, chave_pix, tipo_chave FROM pix_keys WHERE user_id = ?',
      [req.params.userId]
    );

    res.json({ success: true, data: keys });
  } catch (err) {
    console.error('❌ Erro ao buscar chaves PIX:', err);
    res.status(500).json({ success: false, message: 'Erro ao buscar chaves PIX' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ POST - Solicitar saque
app.post('/api/wallet/withdraw', async (req, res) => {
  let conn;
  try {
    const { userId, valor, chavePix, tipoChave } = req.body;
    
    if (!userId || !valor || valor <= 0 || !chavePix) {
      return res.status(400).json({ success: false, message: 'Dados inválidos' });
    }

    conn = await pool.getConnection();

    // Verificar saldo
    const wallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [userId]);
    if (!wallet || wallet.length === 0 || wallet[0].saldo < valor) {
      return res.status(400).json({ success: false, message: 'Saldo insuficiente' });
    }

    const saldoAnterior = parseFloat(wallet[0].saldo);
    const saldoNovo = saldoAnterior - valor;

    // Criar pedido de saque
    const result = await conn.query(
      `INSERT INTO withdrawals (user_id, valor, chave_pix, tipo_chave, status) 
       VALUES (?, ?, ?, ?, ?)`,
      [userId, valor, chavePix, tipoChave, 'pendente']
    );

    const withdrawalId = result.insertId;

    // Debitar saldo imediatamente e registrar transação pendente
    await conn.query('UPDATE wallets SET saldo = ? WHERE user_id = ?', [saldoNovo, userId]);
    await conn.query(
      `INSERT INTO wallet_transactions 
        (user_id, tipo, valor, descricao, reference_id, status, saldo_anterior, saldo_novo) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, 'saque', valor, `Saque solicitado`, withdrawalId, 'pending', saldoAnterior, saldoNovo]
    );

    // Buscar dados do usuário para notificação
    const user = await conn.query('SELECT nome, email FROM users WHERE id = ?', [userId]);
    
    if (user && user.length > 0) {
      notifyNewOrder(`
🏦 NOVO SAQUE SOLICITADO
👤 Usuário: ${user[0].nome}
💰 Valor: R$ ${valor.toFixed(2)}
🔑 Chave PIX: ${chavePix.substring(0, 10)}...
⏰ Aguardando aprovação
      `.trim());
    }

    res.json({
      success: true,
      message: 'Saque solicitado com sucesso! Aguarde aprovação.',
      withdrawId: withdrawalId
    });
  } catch (err) {
    console.error('❌ Erro ao solicitar saque:', err);
    res.status(500).json({ success: false, message: 'Erro ao solicitar saque' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ GET - Listar pedidos de saque (ADMIN)
app.get('/api/wallet/withdrawals', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const withdrawals = await conn.query(
      `SELECT w.id, w.user_id, w.valor, w.chave_pix, w.tipo_chave, w.status, 
              w.motivo_rejeicao, w.admin_notes, w.requested_at, w.processed_at,
              u.nome, u.email
       FROM withdrawals w
       JOIN users u ON w.user_id = u.id
       ORDER BY w.requested_at DESC`
    );

    res.json({ success: true, data: withdrawals });
  } catch (err) {
    console.error('❌ Erro ao listar saques:', err);
    res.status(500).json({ success: false, message: 'Erro ao listar saques' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ PUT - Aprovar saque (ADMIN)
app.put('/api/wallet/withdrawals/:id/approve', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const withdrawalId = req.params.id;
    const { adminNotes } = req.body;

    conn = await pool.getConnection();

    const withdrawal = await conn.query(
      'SELECT * FROM withdrawals WHERE id = ?',
      [withdrawalId]
    );

    if (!withdrawal || withdrawal.length === 0) {
      return res.status(404).json({ success: false, message: 'Saque não encontrado' });
    }

    const w = withdrawal[0];

    // Atualizar transação pendente para concluída
    await conn.query(
      `UPDATE wallet_transactions SET status = ?, descricao = ? 
       WHERE reference_id = ? AND tipo = 'saque'`,
      ['completed', `Saque aprovado para ${w.chave_pix}`, withdrawalId]
    );

    // Atualizar status de saque
    await conn.query(
      'UPDATE withdrawals SET status = ?, processed_at = NOW(), admin_notes = ? WHERE id = ?',
      ['aprovado', adminNotes || null, withdrawalId]
    );

    // Notificar usuário
    const user = await conn.query('SELECT nome FROM users WHERE id = ?', [w.user_id]);
    if (user && user.length > 0) {
      notifyNewOrder(`
✅ SAQUE APROVADO
👤 ${user[0].nome}
💰 R$ ${w.valor.toFixed(2)} será transferido para sua chave PIX
🔑 ${w.chave_pix}
      `.trim());
    }

    res.json({ success: true, message: 'Saque aprovado com sucesso' });
  } catch (err) {
    console.error('❌ Erro ao aprovar saque:', err);
    res.status(500).json({ success: false, message: 'Erro ao aprovar saque' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ PUT - Rejeitar saque (ADMIN)
app.put('/api/wallet/withdrawals/:id/reject', authenticateAdmin, async (req, res) => {
  let conn;
  try {
    const withdrawalId = req.params.id;
    const { motivo, adminNotes } = req.body;

    conn = await pool.getConnection();

    const withdrawal = await conn.query(
      'SELECT * FROM withdrawals WHERE id = ?',
      [withdrawalId]
    );

    if (!withdrawal || withdrawal.length === 0) {
      return res.status(404).json({ success: false, message: 'Saque não encontrado' });
    }

    const w = withdrawal[0];

    // Reembolsar saldo
    await conn.query(
      'UPDATE wallets SET saldo = saldo + ? WHERE user_id = ?',
      [w.valor, w.user_id]
    );

    // Atualizar transação pendente para rejeitada
    await conn.query(
      `UPDATE wallet_transactions SET status = ?, descricao = ? 
       WHERE reference_id = ? AND tipo = 'saque'`,
      ['rejected', `Saque rejeitado: ${motivo || 'Sem motivo especificado'}`, withdrawalId]
    );

    // Atualizar status
    await conn.query(
      'UPDATE withdrawals SET status = ?, motivo_rejeicao = ?, processed_at = NOW(), admin_notes = ? WHERE id = ?',
      ['rejeitado', motivo || 'Rejeitado pelo admin', adminNotes || null, withdrawalId]
    );

    // Notificar usuário
    const user = await conn.query('SELECT nome FROM users WHERE id = ?', [w.user_id]);
    if (user && user.length > 0) {
      notifyNewOrder(`
❌ SAQUE REJEITADO
👤 ${user[0].nome}
💰 R$ ${w.valor.toFixed(2)}
📝 Motivo: ${motivo || 'Não especificado'}
Tente novamente mais tarde.
      `.trim());
    }

    res.json({ success: true, message: 'Saque rejeitado' });
  } catch (err) {
    console.error('❌ Erro ao rejeitar saque:', err);
    res.status(500).json({ success: false, message: 'Erro ao rejeitar saque' });
  } finally {
    if (conn) conn.release();
  }
});

// ✅ POST - Comprar com saldo da carteira
app.post('/api/orders/buy-with-wallet', async (req, res) => {
  let conn;
  try {
    const { userId, items, name, email, phone, endereco, numero, complemento, bairro, cidade, estado, cep } = req.body;
    console.log('Compra com wallet:', { userId, items, name, email, phone });

    if (!userId || !items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Dados inválidos' });
    }

    if (!name || !email || !phone) {
      return res.status(400).json({ success: false, message: 'Dados de contato incompletos' });
    }

    // Calcular total
    let total = 0;
    for (const item of items) {
      total += parseFloat(item.price) * parseInt(item.quantity);
    }
    console.log('Total calculado:', total);

    conn = await pool.getConnection();

    // Verificar saldo
    const wallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [userId]);
    console.log('Wallet encontrado:', wallet);
    if (!wallet || wallet.length === 0 || wallet[0].saldo < total) {
      console.log('Saldo insuficiente:', wallet[0]?.saldo, 'vs', total);
      return res.status(400).json({ success: false, message: 'Saldo insuficiente' });
    }

    // Buscar dados do usuário
    const user = await conn.query('SELECT nome, email FROM users WHERE id = ?', [userId]);
    if (!user || user.length === 0) {
      return res.status(404).json({ success: false, message: 'Usuário não encontrado' });
    }

    // Criar pedidos para cada item
    for (const item of items) {
      const result = await conn.query(
        `INSERT INTO orders 
          (user_id, product_name, quantity, price, total_amount, name, email, phone, endereco, numero, complemento, bairro, cidade, estado, cep, payment_method, payment_id, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, item.name, item.quantity, item.price, (item.price * item.quantity), name, email, phone, endereco || null, numero || null, complemento || null, bairro || null, cidade || null, estado || null, cep || null, 'wallet', null, 'completed']
      );
    }

    // Debitar saldo
    await conn.query(
      'UPDATE wallets SET saldo = saldo - ? WHERE user_id = ?',
      [total, userId]
    );

    // Registrar transação
    const newWallet = await conn.query('SELECT saldo FROM wallets WHERE user_id = ?', [userId]);
    const saldoNovo = newWallet[0].saldo;
    const saldoAnterior = saldoNovo + total;

    const itemNames = items.map(i => i.name).join(', ');
    await conn.query(
      `INSERT INTO wallet_transactions 
        (user_id, tipo, valor, descricao, status, saldo_anterior, saldo_novo) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, 'compra', total, `Compra: ${itemNames}`, 'completed', saldoAnterior, saldoNovo]
    );

    res.json({
      success: true,
      message: 'Compra realizada com sucesso!',
      novoSaldo: saldoNovo,
      totalGasto: total
    });
  } catch (err) {
    console.error('❌ Erro ao comprar com saldo:', err);
    res.status(500).json({ success: false, message: 'Erro ao comprar com saldo' });
  } finally {
    if (conn) conn.release();
  }
});

// Error handler for JSON parse and other middleware errors
app.use((err, req, res, next) => {
  console.error('Middleware error:', err);
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'JSON inválido no corpo da requisição'
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Erro interno do servidor'
  });
});

async function ensureWalletSchema() {
  let conn;
  try {
    conn = await pool.getConnection();
    
    // Criar tabela wallets
    await conn.query(`
      CREATE TABLE IF NOT EXISTS wallets (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT NOT NULL UNIQUE,
        saldo DECIMAL(12,2) DEFAULT 0,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    // Criar tabela wallet_transactions
    await conn.query(`
      CREATE TABLE IF NOT EXISTS wallet_transactions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT NOT NULL,
        tipo ENUM('recarga', 'compra', 'saque', 'reembolso') NOT NULL,
        valor DECIMAL(12,2) NOT NULL,
        descricao VARCHAR(255) NULL,
        reference_id VARCHAR(255) NULL,
        status VARCHAR(50) DEFAULT 'completed',
        saldo_anterior DECIMAL(12,2),
        saldo_novo DECIMAL(12,2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    // Criar tabela pix_keys
    await conn.query(`
      CREATE TABLE IF NOT EXISTS pix_keys (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT NOT NULL,
        chave_pix VARCHAR(255) NOT NULL,
        tipo_chave ENUM('cpf', 'email', 'telefone', 'aleatoria') NOT NULL,
        criada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    // Criar tabela withdrawals
    await conn.query(`
      CREATE TABLE IF NOT EXISTS withdrawals (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT NOT NULL,
        valor DECIMAL(12,2) NOT NULL,
        chave_pix VARCHAR(255) NOT NULL,
        tipo_chave ENUM('cpf', 'email', 'telefone', 'aleatoria') NOT NULL,
        status ENUM('pendente', 'aprovado', 'rejeitado', 'concluido') DEFAULT 'pendente',
        motivo_rejeicao VARCHAR(255) NULL,
        telegram_notified TINYINT(1) DEFAULT 0,
        admin_notes VARCHAR(255) NULL,
        requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        processed_at TIMESTAMP NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    // Criar tabela pix_recharges
    await conn.query(`
      CREATE TABLE IF NOT EXISTS pix_recharges (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT NOT NULL,
        valor DECIMAL(12,2) NOT NULL,
        qr_code TEXT NULL,
        copy_paste VARCHAR(500) NULL,
        payment_id VARCHAR(255) NULL,
        status VARCHAR(50) DEFAULT 'pendente',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        confirmed_at TIMESTAMP NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);
    
    console.log('✅ Schema de carteira verificado/criado com sucesso');
  } catch (err) {
    console.error('❌ Erro ao assegurar esquema wallet:', err);
  } finally {
    if (conn) conn.release();
  }
}

// ==================== INICIAR SERVIDOR ====================
const PORT = process.env.PORT || 3000;

async function startServer() {
<<<<<<< HEAD
  await ensureUsersTable();
=======
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  await ensureProductsSchema();
  await ensureImagemColumnType();
  await ensureDescricaoColumnType();
  await ensureSettingsSchema();
  await ensureWalletSchema();
<<<<<<< HEAD
=======
  await paymentService.ensurePaymentsSchema();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  app.listen(PORT, () => {
    console.log(`\n✅ Servidor ALEC UNLOCK rodando na porta ${PORT}`);
    console.log(`📱 Acesse: http://localhost:${PORT}\n`);
  });
<<<<<<< HEAD
=======

  setInterval(async () => {
    try {
      await paymentService.cancelExpiredPayments();
    } catch (err) {
      console.error('❌ Falha ao cancelar pagamentos expirados:', err);
    }
  }, 60 * 1000);
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
}

startServer();