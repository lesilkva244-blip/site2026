# Banco de dados do sistema

Este projeto utiliza duas tabelas principais no banco MariaDB:

## Tabela `users`
Armazena os usuários registrados e as configurações do perfil.

Campos:
- `id` INT AUTO_INCREMENT PRIMARY KEY
- `nome` VARCHAR(255) NOT NULL
- `email` VARCHAR(255) NOT NULL UNIQUE
- `senha` VARCHAR(255) NOT NULL
- `telefone` VARCHAR(50) NULL
- `idade` INT NULL
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

## Tabela `orders`
Armazena os pedidos de compra, status do pagamento e histórico de cancelamento.

Campos:
- `id` INT AUTO_INCREMENT PRIMARY KEY
- `user_id` INT NULL
- `product_name` VARCHAR(255) NOT NULL
- `quantity` INT NOT NULL
- `price` DECIMAL(10,2) NOT NULL
- `total_amount` DECIMAL(10,2) NOT NULL
- `name` VARCHAR(255) NOT NULL
- `email` VARCHAR(255) NOT NULL
- `phone` VARCHAR(50) NOT NULL
- `payment_method` VARCHAR(50) NOT NULL
- `payment_id` VARCHAR(255) NOT NULL UNIQUE
- `status` VARCHAR(50) NOT NULL DEFAULT 'pending'
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

## Instruções para configurar o backend

### Variáveis de ambiente
Crie um arquivo `.env` em `backend/` com os seguintes valores:

```
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco
MERCADO_PAGO_ACCESS_TOKEN=SEU_TOKEN_MERCADOPAGO
TELEGRAM_BOT_TOKEN=8764088267:AAHNad8b6BobDdFcXQRcXcWduorJnZKm7DY
TELEGRAM_CHAT_ID=8271496840
```

### Rotas principais do backend

- `POST /register` - registra usuário
- `POST /login` - faz login e retorna dados do usuário
- `GET /profile/:id` - lê perfil do usuário
- `PUT /profile/:id` - atualiza nome, telefone e idade
- `GET /orders?userId=<id>` - lista pedidos do usuário
- `POST /cancel-order` - cancela pedido pendente
- `POST /create-payment` - cria pagamento PIX no Mercado Pago
- `GET /check-payment/:id` - verifica status do pagamento

### Observações

- O pedido só será confirmado após o pagamento aprovado no Mercado Pago.
- Quando o pagamento for aprovado, o backend envia mensagem automática para o Telegram com os dados do pedido.
- A recuperação de senha por email foi removida e substituída por um painel de perfil completo.

## SQL de criação das tabelas

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  telefone VARCHAR(50),
  idade INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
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
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```
