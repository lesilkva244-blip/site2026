# ✅ CHECKLIST PRÉ-PRODUÇÃO

## 🔧 Setup Inicial (Complete ANTES de testar)

### 1. Verificar Backend
- [ ] Arquivo `backend/server.js` existe
- [ ] Arquivo `backend/.env` existe e tem MERCADO_PAGO_ACCESS_TOKEN
- [ ] Arquivo `backend/init.sql` existe
- [ ] Pasta `backend/node_modules` existe (se não, rode `npm install`)

### 2. Verificar Banco de Dados
- [ ] MariaDB está instalado no seu PC
- [ ] MariaDB está rodando (verifique Services)
- [ ] Banco de dados `dados` foi criado (rode `init.sql`)
- [ ] Tabelas `users` e `orders` existem

### 3. Verificar Frontend
- [ ] Arquivo `index.html` existe
- [ ] Arquivo `script.js` existe e tem funções reescritas
- [ ] Arquivo `style.css` existe

---

## 🚀 Iniciação (5 minutos)

### Passo 1: Iniciar Backend

```bash
# 1. Abrir terminal na pasta aprendizagem
cd c:\Users\alexandre\Pictures\aprendizagem

# 2. Entrar na pasta backend
cd backend

# 3. Rodar servidor
node server.js
```

**Esperado no terminal:**
```
✅ Conectado ao MariaDB com sucesso!
Servidor rodando na porta 3000!
Backend rodando!
```

✅ Se viu isso → SUCESSO! Deixe este terminal aberto

❌ Se viu erro → Verifique:
- MariaDB não está rodando? Procure "Services" no Windows
- Porta 3000 já está em uso? Mate outro processo
- Credenciais erradas? Verifique `.env`

---

## 🧪 Teste Funcional (10 minutos)

### Passo 2: Abrir Frontend

```
1. Abra o arquivo: c:\Users\alexandre\Pictures\aprendizagem\index.html
   (Duplo clique ou arraste para navegador)

2. OU use servidor local:
   Abra outro terminal em aprendizagem/
   python -m http.server 8000
   Depois acesse: http://localhost:8000
```

✅ Página carrega sem erros

### Passo 3: Teste de Login

```
1. Clique em "Login" (canto superior esquerdo)
2. Escreva qualquer nome (ex: "João Silva")
3. Clique "Entrar"
```

✅ Modal fecha e seu nome aparece no topo

### Passo 4: Teste de Carrinho

```
1. Clique em ❤️ ou 🛒 em ao menos 2 produtos
2. Veja carrinho atualizar (canto superior direito)
3. Clique em "Ir para Checkout"
```

✅ Modal de checkout abre

### Passo 5: Preenchimento Checkout

```
1. Preencha formulário:
   - Nome: João
   - Email: joao@example.com
   - Telefone: 11999999999
   - Endereço: Rua Teste, 123

2. Clique "Confirmar Pedido"
```

✅ PIX modal abre com QR Code

### Passo 6: VERIFICAÇÃO CRÍTICA - QR Code

```
1. Você deve ver:
   ✅ QR Code (imagem quadrada com padrão)
   ✅ Código PIX (texto para copiar)
   ✅ Timer contando (10:00 → 9:59 → ...)
   ✅ Botão "Pagamento Realizado"
   ✅ Botão "Copiar Código"

❌ Se não vir QR:
   → Abra F12 (Console)
   → Verifique se tem erro
   → Backend pode não estar respondendo
```

### Passo 7: VERIFICAÇÃO CRÍTICA - Payment ID

```
1. Abra Console (F12)
2. Digite: console.log(window.currentPaymentId)
3. Aperte Enter

✅ Esperado: Algo como "1234567890123"
❌ Inesperado: undefined, null, ou error
```

**Se vir `undefined`:**
- Verifique console se tem erro de fetch
- Backend não respondeu a POST /create-payment
- Confirme que backend está rodando

**Se viu número:** ✅ SUCESSO! Mercado Pago gerou payment_id real

### Passo 8: Confirmar Pagamento

```
1. Clique em "Pagamento Realizado"
2. Aguarde 3 segundos

✅ Status deve mudar para:
   "⏳ Pagamento Pendente" (amarelo)
   OU
   "✅ Pagamento Aprovado!" (verde)
```

**Se ficou "Pagamento Pendente":**
- ✅ NORMAL! Significa que o Mercado Pago não processou ainda
- Clique novamente para tentar verificar

**Se virou "Pagamento Aprovado!" (verde):**
- ✅ EXCELENTE! Pagamento foi processado
- Modal deve fechar
- Deve aparecer "Pedido recebido!"

### Passo 9: Verificar no Perfil

```
1. Clique em "Meu Perfil" (canto superior)
2. Veja seção "Meus Pedidos"

✅ Esperado: Novo pedido com:
   - ID (PED-xxxxx)
   - Total
   - Status
   - Data
```

---

## 🔍 Verificações Avançadas

### Verificar no Mercado Pago Dashboard

```
1. Abra: https://www.mercadopago.com.br/business
2. Faça login com sua conta MP
3. Vá: Sistema → Transações
4. Procure por seu pagamento

✅ Esperado ver:
   - Valor bate com total do carrinho
   - Status (Pendientes ou Aprobado)
   - Payment ID bate com console
```

### Verificar no Banco de Dados

```bash
# Abra terminal (cmd)
mysql -u root -p070731

# No MySQL:
USE dados;
SELECT * FROM orders ORDER BY created_at DESC LIMIT 1;

# Esperado:
user_id | payment_id | total | status | created_at
123     | 1234567890 | 99.90 | 'paid' | 2025-01-15...
```

### Verificar Logs no Backend

```
Veja o terminal onde rodou `node server.js`

✅ Esperado ver linhas tipo:
POST /create-payment ... 200
Payment created: 1234567890123
GET /check-payment/1234567890123 ... 200
Payment status: approved
```

---

## ⚠️ Possíveis Problemas

### Problema 1: "Network Error ao clicar em Confirmar"
```
Solução:
1. Backend não está rodando? Abra terminal e: cd backend && node server.js
2. Porto 3000 em uso? Mude servidor.js para outro port
3. Firewall bloqueando? Permita Node.js
```

### Problema 2: "QR Code branco ou vazio"
```
Solução:
1. Verifique console F12 se tem erro
2. Mercado Pago access token inválido?
3. Confira .env MERCADO_PAGO_ACCESS_TOKEN
```

### Problema 3: "Pagamento nunca aprova"
```
Solução:
1. Aguarde 1-2 min (MP pode estar lento)
2. Clique novamente em "Pagamento Realizado"
3. No Mercado Pago: a transação pode estar pendente mesmo
4. Use /check-payment manual via terminal:
   curl http://localhost:3000/check-payment/1234567890123
```

### Problema 4: "Erro de conexão com banco"
```
Solução:
1. MariaDB está rodando? Services → MariaDB
2. Credenciais certas em .env?
3. Banco `dados` criado? mysql < backend/init.sql
4. Seu IP é localhost 127.0.0.1? Dentro da rede local?
```

---

## 👮 Teste de Segurança

### Verificar .env Protegido
- [ ] Arquivo `.env` NÃO foi commitado (não compartilhado)
- [ ] MERCADO_PAGO_ACCESS_TOKEN não está em script.js público
- [ ] Senhas do DB não estão em HTML

### Verificar CORS
- [ ] Backend aceita POST/GET de http://localhost:8000
- [ ] Headers Content-Type corretos

### Verificar Validação
- [ ] Backend valida dados recebidos
- [ ] Frontend valida dados do forma
- [ ] Nenhum SQL injection possível

---

## 📋 Pré-Produção Checklist Final

- [ ] Todos os testes acima passaram
- [ ] QR Code dinâmico funcionando
- [ ] Payment ID armazenado corretamente
- [ ] Status verificação real funcionando
- [ ] Pedidos aparecem no Dashboard MP
- [ ] Pedidos salvos no banco de dados
- [ ] Nenhum erro no console (F12)
- [ ] Nenhum erro no terminal do backend
- [ ] Fallback testado (desligar backend, verificar se usa fallback)

---

## 🎉 Se Tudo Passou!

✅ **Seu sistema está 100% pronto para usar!**

Próximas melhorias opcionais:
1. Webhook em tempo real
2. Email de confirmação
3. SMS de rastreamento
4. Dashboard de vendas
5. Certificado SSL para HTTPS

---

## 📞 Suporte Rápido

| Erro | Solução Rápida |
|------|---|
| Network refused | `cd backend && node server.js` |
| QR branco | Verifique access token em `.env` |
| Status nunca muda | Aguarde 1-2 min e clique novamente |
| Banco não conecta | Inicie MariaDB (Services) |
| Porta em uso | Mude port em `.env` |

---

**Boa sorte! 🚀**

Quando tiver sucesso em TODOS os passos → **Sistema está em Produção!**
