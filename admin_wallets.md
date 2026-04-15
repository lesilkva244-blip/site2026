# 💰 Admin Wallets - Gerenciamento de Saldos

## ✨ Novo: Painel Admin de Saldos

Adicionada **nova aba "Saldos"** no painel administrativo que permite visualizar e editar os saldos dos usuários manualmente.

---

## 🎯 Funcionalidades

### 📊 Listar Todos os Usuários com Saldos

A aba **Saldos** exibe uma tabela com:

| Coluna | Descrição |
|--------|-----------|
| **ID** | ID do usuário |
| **Nome** | Nome do usuário |
| **Email** | Email do usuário |
| **CPF** | CPF do usuário (se informado) |
| **Saldo** | Saldo atual em reais |
| **Ações** | Botão para editar saldo |

### 🔍 Buscar Usuários

Campo de busca em tempo real filtra por:
- Nome do usuário
- Email

### ✏️ Editar Saldo Manualmente

Ao clicar em "Editar":
1. Abre modal com informações do usuário
2. Mostra saldo atual
3. Campo para inserir novo saldo
4. Campo para motivo da alteração (obrigatório)
5. Botão para confirmar

### 📝 Registro Automático

Cada edição de saldo é **automaticamente registrada** no histórico de transações com:
- **Saldo anterior** registrado
- **Saldo novo** registrado
- **Tipo**: "recarga" (se aumentou) ou "saque" (se diminuiu)
- **Motivo**: Preenchido pelo admin

---

## 🔧 Como Usar

### 1️⃣ Abrir Painel Admin

```javascript
// Clique no botão "Administração" na página
// Digite a senha de segurança
// Aba "Produtos" abrirá automaticamente
```

### 2️⃣ Ir para Aba de Saldos

```javascript
// Clique na aba "Saldos"
// A tabela com todos os usuários será carregada
```

### 3️⃣ Buscar um Usuário

```javascript
// Digite nome ou email no campo de busca
// A tabela filtra em tempo real
```

### 4️⃣ Editar Saldo

```javascript
// Clique no botão "Editar" na linha do usuário
// Modal abrirá mostrando:
//   - Nome do usuário
//   - Saldo atual
//   - Campo para novo saldo
//   - Campo para motivo
// Preencha e clique "Atualizar Saldo"
```

### 5️⃣ Atualizar Listagem

```javascript
// Clique em "Atualizar" para recarregar a tabela
// Ou edite outro usuário (recarrega automaticamente)
```

---

## 📡 APIs Backend

### GET `/api/admin/wallets`

**Autenticação:** Bearer token (admin)

**Resposta:**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@example.com",
    "cpf": "12345678901",
    "telefone": "+5511999999999",
    "created_at": "2024-01-15 10:30:00",
    "saldo": 250.50
  },
  ...
]
```

### PUT `/api/admin/wallets/:userId`

**Autenticação:** Bearer token (admin)

**Body:**
```json
{
  "novoSaldo": 500.00,
  "motivo": "Crédito de cliente via suporte"
}
```

**Resposta:**
```json
{
  "success": true,
  "saldoAnterior": 250.50,
  "saldoNovo": 500.00,
  "diferenca": 249.50,
  "transacaoId": 12345
}
```

---

## 💻 Frontend Methods

### `loadAdminWallets()`
Carrega todos os usuários com saldos do servidor e renderiza a tabela.

### `renderAdminWalletsTable(wallets)`
Renderiza a tabela HTML com os dados dos usuários.

### `filterAdminWalletsTable(searchTerm)`
Filtra a tabela em tempo real conforme texto digitado.

### `openEditWalletModal(userId, userName, currentBalance)`
Abre o modal para editar saldo de um usuário.

### `submitEditWalletForm(e)`
Envia a alteração de saldo para o backend.

---

## 🗂️ Arquivos Modificados

✅ `app.js`
- Adicionados 5 novos métodos para wallets admin
- Event listener para formulário de edição
- Integração com API do backend

✅ `index.html`
- Nova aba "Saldos" no painel admin
- Tabela de usuários com filtro
- Modal para editar saldo

✅ `styles.css`
- Estilos para tabela de wallets
- Estilos para campo de busca
- Estilos responsivos para mobile

---

## 🔒 Segurança

✅ Autenticação obrigatória com token admin
✅ Validação no servidor antes de atualizar
✅ Registro de auditoria (quem alterou e por quê)
✅ Motivo obrigatório para todas as alterações
✅ Transações registradas automaticamente

---

## 📱 Responsiveness

A interface é **totalmente responsiva**:
- ✅ Desktop: Tabela completa com todas as colunas
- ✅ Tablet: Tabela com scroll horizontal se necessário
- ✅ Mobile: Tabela compacta com estilos otimizados

---

## 🚀 Próximas Sugestões

- [ ] Exportar relatório de saldos em CSV
- [ ] Gráfico visual de saldos dos usuários
- [ ] Filtro por faixa de saldo
- [ ] Ações em lote (editar múltiplos)
- [ ] Histórico de alterações de saldo por usuário

