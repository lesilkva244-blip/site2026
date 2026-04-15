-- Tabela de usuários com CPF e endereço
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
);

-- Tabela de recuperação de senha
CREATE TABLE IF NOT EXISTS password_resets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de pedidos
CREATE TABLE IF NOT EXISTS orders (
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
);

-- Tabela de produtos para backend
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
);

-- Produtos iniciais (template - remova conforme desejar)
-- INSERT IGNORE INTO products (categoria, nome, descricao, preco, icone, popular, novo, imagem) VALUES
-- ('tools', 'Unlock Tool Pro', 'Acesso por 6 horas', 0.20, '🔓', 1, 0, 'assets/produto1.png');

-- Se a tabela orders já existir, adicione estes campos:
-- ALTER TABLE orders ADD COLUMN endereco VARCHAR(255) NULL;
-- ALTER TABLE orders ADD COLUMN numero VARCHAR(20) NULL;
-- ALTER TABLE orders ADD COLUMN complemento VARCHAR(255) NULL;
-- ALTER TABLE orders ADD COLUMN bairro VARCHAR(255) NULL;
-- ALTER TABLE orders ADD COLUMN cidade VARCHAR(100) NULL;
-- ALTER TABLE orders ADD COLUMN estado VARCHAR(50) NULL;
-- ALTER TABLE orders ADD COLUMN cep VARCHAR(20) NULL;

-- Tabelas de carrinho (opcional para backend)
CREATE TABLE IF NOT EXISTS carts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS cart_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cart_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (cart_id) REFERENCES carts(id)
);

-- Se você já tiver a tabela orders criada no banco, adicione estes campos manualmente:
-- ALTER TABLE orders ADD COLUMN user_id BIGINT NULL;
-- ALTER TABLE orders ADD COLUMN price DECIMAL(10,2) NOT NULL;
-- ALTER TABLE orders ADD COLUMN total_amount DECIMAL(12,2) NOT NULL;

-- ==================== SISTEMA DE CARTEIRA / WALLET ====================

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
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de chaves PIX do usuário
CREATE TABLE IF NOT EXISTS pix_keys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  chave_pix VARCHAR(255) NOT NULL,
  tipo_chave ENUM('cpf', 'email', 'telefone', 'aleatoria') NOT NULL,
  criada_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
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
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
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
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

<<<<<<< HEAD
=======
-- Tabela de pagamentos PIX/Mercado Pago
CREATE TABLE IF NOT EXISTS pagamentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  payment_id VARCHAR(255) NOT NULL UNIQUE,
  usuario_id VARCHAR(255) NULL,
  valor DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'approved', 'canceled') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NULL
);

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
-- Se 
-- node migrate.js (já executado - colunas adicionadas com sucesso)você já tiver a tabela users criada no banco, execute o script migrate.js para adicionar as colunas: