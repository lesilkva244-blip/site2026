-- ==================== SCRIPT DE CRIAÇÃO - CARTEIRA WALLET ====================
-- Execute este script no seu banco de dados para criar as tabelas da carteira

-- Tabela de saldos da carteira
CREATE TABLE IF NOT EXISTS wallets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE,
  saldo DECIMAL(12,2) DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de transações da carteira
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
