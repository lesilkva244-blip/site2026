# Tabelas do Site

# Tabelas do Site

## users
Armazena os dados dos usuários cadastrados.

- id INT AUTO_INCREMENT PRIMARY KEY
- nome VARCHAR(255) NOT NULL
- email VARCHAR(255) NOT NULL UNIQUE
- cpf VARCHAR(20) NULL ✅ (adicionado via migração)
- telefone VARCHAR(50) NULL
- idade INT NULL
- endereco VARCHAR(255) NULL ✅ (adicionado via migração)
- numero VARCHAR(20) NULL ✅ (adicionado via migração)
- complemento VARCHAR(255) NULL ✅ (adicionado via migração)
- bairro VARCHAR(255) NULL ✅ (adicionado via migração)
- cidade VARCHAR(100) NULL ✅ (adicionado via migração)
- estado VARCHAR(50) NULL ✅ (adicionado via migração)
- cep VARCHAR(20) NULL ✅ (adicionado via migração)
- senha VARCHAR(255) NOT NULL
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

Uso:
- registro de usuário
- login
- perfil do usuário
- associação de pedidos e carrinhos

## orders
Armazena pedidos de pagamento via Mercado Pago.

- id INT AUTO_INCREMENT PRIMARY KEY
- user_id BIGINT NULL
- product_name VARCHAR(255) NOT NULL
- quantity INT NOT NULL
- price DECIMAL(10,2) NOT NULL
- total_amount DECIMAL(12,2) NOT NULL
- name VARCHAR(255) NOT NULL
- email VARCHAR(255) NOT NULL
- phone VARCHAR(255) NOT NULL
- payment_method VARCHAR(50) NOT NULL
- payment_id VARCHAR(255)
- status VARCHAR(50) DEFAULT 'pending'
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

Uso:
- histórico de pedidos
- verificação de pagamento
- cancelamento de pedido

## password_resets
Armazena tokens para recuperação de senha.

- id INT AUTO_INCREMENT PRIMARY KEY
- email VARCHAR(255) NOT NULL
- token VARCHAR(255) NOT NULL
- expires_at DATETIME NOT NULL
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

Uso:
- reset de senha por email

## carts
Armazena carrinhos persistentes de usuários (opcional).

- id INT AUTO_INCREMENT PRIMARY KEY
- user_id BIGINT NOT NULL
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Uso:
- carrinho do usuário salvo no backend

## cart_items
Itens associados a um carrinho.

- id INT AUTO_INCREMENT PRIMARY KEY
- cart_id INT NOT NULL
- product_id INT NOT NULL
- product_name VARCHAR(255) NOT NULL
- quantity INT NOT NULL
- unit_price DECIMAL(10,2) NOT NULL
- total_price DECIMAL(12,2) NOT NULL
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
- updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Uso:
- itens do carrinho de compra

## order_items
Itens associados a um pedido.

- id INT AUTO_INCREMENT PRIMARY KEY
- order_id INT NOT NULL
- product_id INT NULL
- product_name VARCHAR(255) NOT NULL
- quantity INT NOT NULL
- unit_price DECIMAL(10,2) NOT NULL
- total_price DECIMAL(12,2) NOT NULL
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

Uso:
- separar itens dentro de um pedido

## payments (opcional)
Armazena detalhes de pagamentos do Mercado Pago.

- id INT AUTO_INCREMENT PRIMARY KEY
- order_id INT NOT NULL
- payment_id VARCHAR(255) NOT NULL
- status VARCHAR(50) NOT NULL
- qr_code TEXT NULL
- raw_response JSON NULL
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

Uso:
- histórico completo de pagamentos
- reconciliação de transações

---

## Observações
- A tabela `users` deve guardar `cpf`, `endereco`, `numero`, `complemento`, `idade` e outros dados de endereço se o objetivo for ter cadastro completo.
- A tabela `orders` deve ser usada para salvar os pedidos reais gerados pelo backend.
- O carrinho pode começar no frontend, mas `carts` e `cart_items` são recomendados para evolução futura.
