# Documentação Completa do Banco de Dados - Game Store

Este documento descreve todas as tabelas do banco de dados MariaDB utilizadas no sistema Game Store, incluindo estrutura, campos e instruções de configuração.

## Tabelas do Banco de Dados

### Tabela `users`
Armazena os usuários registrados e as configurações do perfil.

**Estrutura da Tabela:**
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  telefone VARCHAR(50) NULL,
  idade INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Campos:**
- `id` INT AUTO_INCREMENT PRIMARY KEY - Identificador único do usuário
- `nome` VARCHAR(255) NOT NULL - Nome completo do usuário
- `email` VARCHAR(255) NOT NULL UNIQUE - Email do usuário (único)
- `senha` VARCHAR(255) NOT NULL - Senha criptografada
- `telefone` VARCHAR(50) NULL - Telefone do usuário
- `idade` INT NULL - Idade do usuário
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP - Data de criação do registro

### Tabela `orders`
Armazena os pedidos de compra, status do pagamento e histórico de cancelamento.

**Estrutura da Tabela:**
```sql
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  payment_id VARCHAR(255) NOT NULL UNIQUE,
  status VARCHAR(50) NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

**Campos:**
- `id` INT AUTO_INCREMENT PRIMARY KEY - Identificador único do pedido
- `user_id` INT NULL - ID do usuário (pode ser NULL para pedidos de visitantes)
- `product_name` VARCHAR(255) NOT NULL - Nome do produto
- `quantity` INT NOT NULL - Quantidade do produto
- `price` DECIMAL(10,2) NOT NULL - Preço unitário
- `total_amount` DECIMAL(10,2) NOT NULL - Valor total do pedido
- `name` VARCHAR(255) NOT NULL - Nome do comprador
- `email` VARCHAR(255) NOT NULL - Email do comprador
- `phone` VARCHAR(50) NOT NULL - Telefone do comprador
- `payment_method` VARCHAR(50) NOT NULL - Método de pagamento (PIX)
- `payment_id` VARCHAR(255) NOT NULL UNIQUE - ID único do pagamento
- `status` VARCHAR(50) NOT NULL DEFAULT 'pending' - Status do pedido (pending, approved, cancelled)
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP - Data de criação do pedido
- `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP - Data da última atualização

## Instruções de Configuração

### 1. Instalação das Dependências
Navegue até a pasta `backend/` e execute:
```bash
npm install
```

### 2. Configuração do Banco de Dados
1. Crie um banco de dados MariaDB/MySQL
2. Execute os comandos SQL acima para criar as tabelas `users` e `orders`

### 3. Variáveis de Ambiente
Crie um arquivo `.env` na pasta `backend/` com as seguintes variáveis:

```env
# Configurações do Banco de Dados
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco

# Mercado Pago
MERCADO_PAGO_ACCESS_TOKEN=SEU_TOKEN_MERCADOPAGO

# Telegram Bot
TELEGRAM_BOT_TOKEN=SEU_BOT_TOKEN
TELEGRAM_CHAT_ID=SEU_CHAT_ID

# Email (Nodemailer)
EMAIL_USER=seu_email@gmail.com
EMAIL_PASS=sua_senha_app
```

### 4. Executar o Servidor
```bash
node server.js
```

O servidor será iniciado na porta 3000 (ou a porta definida na variável de ambiente PORT).

## Funcionalidades Implementadas

- **Autenticação**: Registro e login de usuários
- **Perfil**: Edição de dados pessoais
- **Compras**: Modal de compra com geração de PIX via Mercado Pago
- **Pagamentos**: Verificação automática do status dos pagamentos
- **Notificações**: Telegram e email para confirmações de pedidos
- **Histórico**: Visualização e cancelamento de pedidos no perfil

## Notas Importantes

- Todas as senhas são criptografadas usando bcrypt
- Os pagamentos PIX são gerados via Mercado Pago SDK v1.5.2
- Notificações são enviadas tanto via Telegram quanto email
- Pedidos podem ser feitos por usuários logados ou visitantes