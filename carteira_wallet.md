# 💰 Sistema de Carteira Digital - ALEC UNLOCK

## Visão Geral

Sistema completo de carteira digital (wallet) tipo "casino online", permitindo que usuários façam:
- **Recarga de saldo** via PIX
- **Compras com saldo** da plataforma
- **Saques para suas contas**
- **Histórico de transações**

## 📋 Arquitetura do Sistema

### Banco de Dados

#### Tabelas Criadas:

1. **wallets** - Armazena saldo do usuário
   - user_id (unique)
   - saldo (decimal)

2. **wallet_transactions** - Histórico de todas as movimentações
   - user_id
   - tipo (recarga, compra, saque, reembolso)
   - valor
   - status

3. **pix_keys** - Chaves PIX do usuário para receber saques
   - user_id
   - chave_pix
   - tipo_chave (cpf, email, telefone, aleatoria)

4. **withdrawals** - Pedidos de saque pendentes
   - user_id
   - valor
   - chave_pix
   - status (pendente, aprovado, rejeitado, concluido)
   - telegram_notified

5. **pix_recharges** - Rastreamento de recargas
   - user_id
   - valor
   - payment_id
   - status

---

## 🚀 APIs Criadas

### Endpoints de Carteira

#### 1. Obter Saldo
```
GET /api/wallet/balance/:userId
Response: { success: true, saldo: 150.50 }
```

#### 2. Criar Recarga
```
POST /api/wallet/recharge
Body: { userId, valor }
Response: { success: true, rechargeId, valor }
```

#### 3. Confirmar Recarga (após pagamento)
```
POST /api/wallet/recharge/confirm
Body: { rechargeId, paymentId }
Response: { success: true, novoSaldo }
```

#### 4. Histórico de Transações
```
GET /api/wallet/transactions/:userId
Response: { success: true, data: [...] }
```

#### 5. Salvar Chave PIX
```
POST /api/wallet/pix-keys
Body: { userId, chavePix, tipoChave }
Response: { success: true }
```

#### 6. Listar Chaves PIX
```
GET /api/wallet/pix-keys/:userId
Response: { success: true, data: [...] }
```

#### 7. Solicitar Saque
```
POST /api/wallet/withdraw
Body: { userId, valor, chavePix, tipoChave }
Response: { success: true, withdrawId }
```

#### 8. Comprar com Saldo
```
POST /api/orders/buy-with-wallet
Body: { userId, items: [{name, price, quantity}] }
Response: { success: true, novoSaldo, totalGasto }
```

### Admin Endpoints

#### 1. Listar Pedidos de Saque
```
GET /api/wallet/withdrawals
Headers: { Authorization: Bearer TOKEN }
Response: { success: true, data: [...] }
```

#### 2. Aprovar Saque
```
PUT /api/wallet/withdrawals/:id/approve
Body: { adminNotes: "Aprovado" }
Response: { success: true }
```

#### 3. Rejeitar Saque
```
PUT /api/wallet/withdrawals/:id/reject
Body: { motivo: "Dados incorretos", adminNotes: "..." }
Response: { success: true }
```

---

## 🎯 Fluxo de Uso

### 1. Recarga de Saldo
```
1. Usuário clica em "Recarga" na carteira
2. Digita valor (R$ 50)
3. Sistema gera QR Code PIX
4. Usuário escaneia e paga
5. PIX confirmado → Saldo creditado instantaneamente
```

### 2. Cadastro de Chave PIX
```
1. Usual clica em "Minhas Chaves PIX"
2. Seleciona tipo (CPF, Email, Telefone, Aleatória)
3. Insere a chave
4. Clica em "Salvar Chave PIX"
5. Chave fica disponível para saques
```

### 3. Saque de Saldo
```
1. Usuário vai em "Sacar"
2. Digita valor (R$ 100)
3. Seleciona chave PIX
4. Insere sua senha
5. Clica "Solicitar Saque"
6. Saque fica "Pendente" no histórico
7. Admin aprova no painel
8. PIX é transferido automaticamente
9. Status muda para "Aprovado"
```

### 4. Compra com Saldo
```
1. Usuário adiciona produtos ao carrinho
2. Escolhe "Pagar com Saldo" no checkout
3. Sistema verifica saldo
4. Se OK, desconta saldo e confirma compra
5. Saldo é registrado no histórico
6. PIX recebido é creditado na conta do admin
```

---

## 💻 Interface Frontend

### Menu de Carteira (Abas)

1. **Recarga** 💳
   - Campo de valor
   - Botões rápidos (R$20, R$50, R$100)
   - Display de QR Code
   - Código PIX para copiar

2. **Sacar** 🏦
   - Campo de valor
   - Seletor de chave PIX
   - Campo de senha
   - Checkbox "Lembrar dados"

3. **Minhas Chaves PIX** 🔑
   - Grid de chaves cadastradas
   - Tipos claramente indicados
   - Botão de deletar
   - Formulário para adicionar nova

4. **Histórico** 📊
   - Lista de transações
   - Ícones por tipo (recarga +, compra -, saque -)
   - Data/hora
   - Saldo após cada transação

---

## 🔐 Segurança

### Implementado:
- Validação de saldo antes de qualquer operação
- Senha obrigatória para saques
- Telegram notifica admin de novos saques
- Admin aprova/rejeita saques manualmente
- Histórico completo rastreável
- Transações registradas com saldo anterior/novo

### Recomendações:
- Implementar 2FA para saques altos
- Rate limiting em recargas
- Verificação de dados bancários
- Auditoria de transações

---

## 📱 Telas Principais

### Página de Carteira
```
┌─────────────────────────────────┐
│        Minha Carteira           │
├─────────────────────────────────┤
│   Saldo Disponível: R$ 500,00   │
│  [Recarregar]  [Sacar]          │
├─────────────────────────────────┤
│ [Recarga] [Sacar] [Chaves] [Hist]
├─────────────────────────────────┤
│ ABA RECARGA                     │
│ Valor: _____ R$                 │
│ [R$20] [R$50] [R$100]           │
│ [Gerar QR Code PIX]             │
└─────────────────────────────────┘
```

---

## ⚙️ Setup & Configuração

### 1. Banco de Dados
As tabelas são criadas automaticamente no `server.js` com a função `ensureWalletSchema()`

### 2. Backend (server.js)
- Endpoints já implementados
- Telegram integration para notificações
- Validações de negócio

### 3. Frontend (app.js)
- Métodos: `loadWalletPage()`, `startRecharge()`, `requestWithdraw()`, etc.
- Event listeners configurados automaticamente

### 4. Estilos (styles.css)
- Design responsivo mobile-first
- Dark mode support
- Animações suaves

---

## 🧪 Testando o Sistema

### 1. Recarga (Mock)
```javascript
// Simula recarga:
app.goToPage('wallet');
// Digita valor → Clica em "Gerar PIX"
// Depois de 3s, saldo é creditado (mock)
```

### 2. Cadastrar Chave PIX
```javascript
// Tipo: CPF
// Chave: 12345678901
// Salva e aparece na lista
```

### 3. Sacar (Pendente)
```javascript
// Valor: 50
// Chave: (selecionada)
// Senha: (da conta)
// Status fica "Pendente"
// Telegram notifica admin
```

### 4. Admin Aprova
```
// Admin vê em: GET /api/wallet/withdrawals
// Clica em "Aprovar"
// PIX é transferido
// Status muda para "Aprovado"
```

---

## 📊 Análises & Relatórios

### Dados Disponíveis para Admin:
- Total em carteiras (soma de todos)
- Saques pendentes
- Saques aprovados (hoje, semana, mês)
- Usuários mais ativos
- Valor médio de saque

---

## 🐛 Troubleshooting

### Problema: Saldo não aparece
- Verificar se wallet foi criada no DB
- Verificar ID do user

### Problema: Recarga não confirma
- Mock espera 3s, verificar console
- Em produção, usar webhook do Mercado Pago

### Problema: PIX não carrega
- Implementar integração com API de PIX real
- Atualmente é mock para demo

---

## 📝 Próximas Melhorias

- [ ] Integração real com Mercado Pago PIX
- [ ] 2FA para saques
- [ ] Comprovante em PDF
- [ ] IPN/Webhook para confirmações automáticas
- [ ] Dashboard de analytics admin
- [ ] Limite de saques por período
- [ ] Verificação de CPF/CNPJ
- [ ] Transferências entre usuários

---

## 🤝 Suporte

Sistema desenvolvido para **ALEC UNLOCK** - Plataforma Digital.

Todas as operações geram notificações via Telegram para o admin.
