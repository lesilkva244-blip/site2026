<<<<<<< HEAD
-- ================================
-- CRIAR BANCO E USAR
-- ================================
CREATE DATABASE IF NOT EXISTS loja;
USE loja;

-- ================================
-- TABELA USERS (BASE DO SISTEMA)
-- ================================
CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  cpf VARCHAR(20),
  telefone VARCHAR(20),
  senha VARCHAR(255),
  endereco VARCHAR(255),
  numero VARCHAR(50),
  complemento VARCHAR(255),
  bairro VARCHAR(100),
  cidade VARCHAR(100),
  estado VARCHAR(50),
  cep VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================
-- TABELA PRODUCTS
-- ================================
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255),
  preco DECIMAL(10,2),
  categoria VARCHAR(100),
  descricao TEXT,
  imagem TEXT,
  imagens JSON NULL,
  popular TINYINT(1) DEFAULT 0,
  novo TINYINT(1) DEFAULT 0,
  em_estoque TINYINT(1) DEFAULT 1,
  criado_por_telegram TINYINT(1) DEFAULT 0,
  criado_por_user_id BIGINT NULL,
  icone VARCHAR(10) DEFAULT '📦',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================
-- TABELA SETTINGS
-- ================================
CREATE TABLE IF NOT EXISTS settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  value TEXT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ================================
-- TABELA ORDERS
-- ================================
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NULL,
  product_name TEXT,
  quantity INT,
  price DECIMAL(10,2),
  total_amount DECIMAL(10,2),
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  endereco VARCHAR(255),
  numero VARCHAR(50),
  complemento VARCHAR(255),
  bairro VARCHAR(100),
  cidade VARCHAR(100),
  estado VARCHAR(50),
  cep VARCHAR(20),
  payment_method VARCHAR(50),
  payment_id VARCHAR(255),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ================================
-- WALLET
-- ================================
=======
-- ==================== SCRIPT DE CRIAÇÃO - CARTEIRA WALLET ====================
-- Execute este script no seu banco de dados para criar as tabelas da carteira

-- Tabela de saldos da carteira
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
CREATE TABLE IF NOT EXISTS wallets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE,
  saldo DECIMAL(12,2) DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

<<<<<<< HEAD
-- ================================
-- TRANSAÇÕES
-- ================================
=======
-- Tabela de transações da carteira
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  tipo ENUM('recarga', 'compra', 'saque', 'reembolso') NOT NULL,
  valor DECIMAL(12,2) NOT NULL,
<<<<<<< HEAD
  descricao VARCHAR(255),
  reference_id VARCHAR(255),
=======
  descricao VARCHAR(255) NULL,
  reference_id VARCHAR(255) NULL,
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  status VARCHAR(50) DEFAULT 'completed',
  saldo_anterior DECIMAL(12,2),
  saldo_novo DECIMAL(12,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
<<<<<<< HEAD
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ================================
-- PIX KEYS
-- ================================
CREATE TABLE IF NOT EXISTS pix_keys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  chave_pix VARCHAR(255),
  tipo_chave ENUM('cpf', 'email', 'telefone', 'aleatoria'),
  criada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ================================
-- SAQUES
-- ================================
CREATE TABLE IF NOT EXISTS withdrawals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  valor DECIMAL(12,2),
  chave_pix VARCHAR(255),
  tipo_chave ENUM('cpf', 'email', 'telefone', 'aleatoria'),
  status ENUM('pendente','aprovado','rejeitado','concluido') DEFAULT 'pendente',
  motivo_rejeicao VARCHAR(255),
  admin_notes VARCHAR(255),
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  processed_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ================================
-- RECARGAS PIX
-- ================================
CREATE TABLE IF NOT EXISTS pix_recharges (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  valor DECIMAL(12,2),
  qr_code TEXT,
  copy_paste VARCHAR(500),
  payment_id VARCHAR(255),
  status VARCHAR(50) DEFAULT 'pendente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  confirmed_at TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ================================
-- PRONTO
-- ================================
SELECT 'BANCO LOJA CONFIGURADO COM SUCESSO 🚀' as status;
=======
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_created (user_id, created_at)
);

-- Tabela de chaves PIX do usuário
CREATE TABLE IF NOT EXISTS pix_keys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  chave_pix VARCHAR(255) NOT NULL,
  tipo_chave ENUM('cpf', 'email', 'telefone', 'aleatoria') NOT NULL,
  criada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id)
);

-- Tabela de pedidos de saque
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
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_user_requested (user_id, requested_at)
);

-- Tabela de recargas PIX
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
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_created (user_id, created_at)
);

-- ✅ Tabelas criadas com sucesso!
-- Agora reinicie seu servidor Node.js para ativar a integração
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
