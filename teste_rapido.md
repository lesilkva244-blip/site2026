# ⚡ Guia Rápido de Teste

## 🎬 Começar em 5 Minutos

### Passo 1: Abrir dois Terminais

**Terminal 1 - Backend:**
```bash
cd backend
node server.js
```

Você verá:
```
✅ Conectado ao MariaDB com sucesso!
Servidor rodando na porta 3000!
```

**Terminal 2 - Frontend (opcional, se quiser server local):**
```bash
python -m http.server 8000
```

### Passo 2: Abrir no Navegador

- Se usou servidor Python: `http://localhost:8000`
- Se abrir arquivo direto: Abra `index.html` direto no navegador

### Passo 3: Testar Fluxo Completo

#### 1️⃣ Login
- Clique em "Login" → Use qualquer nome e clique em "Entrar"
- ✅ Sistema aceita qualquer nome para teste

#### 2️⃣ Adicionar ao Carrinho
- Clique em ❤️ ou 🛒 em qualquer produto
- Veja o carrinho no canto superior direito
- Adicione 2-3 produtos

#### 3️⃣ Checkout
- Clique em **"Ir para Checkout"**
- Preencha:
  - Nome: João Silva
  - Email: joao@example.com
  - Telefone: 11999999999
  - Endereço: Rua Teste, 123

#### 4️⃣ Pagamento PIX
- Selecione **PIX** (único ativo)
- Clique em **"Confirmar Pedido"**
- Aguarde 2-3 segundos...

**Esperado:**
```
✅ Mensagem: "PIX gerado com sucesso!"
✅ QR Code aparece (imagem escaneável)
✅ Código PIX para copiar
✅ Timer contando (10 minutos)
```

#### 5️⃣ Verificar Payment ID

Abra **Console do Navegador** (F12):
```javascript
// No console, digite:
console.log(window.currentPaymentId);
```

Esperado:
```
"1234567890123" (número real do Mercado Pago)
// Não deve ser "undefined" ou "null"
```

#### 6️⃣ Confirmar Pagamento

- Na modal PIX, clique em **"Pagamento Realizado"**
- Aguarde response...

**Esperado:**
```
✅ Status muda para: "⏳ Pagamento Pendente" (amarelo)
OU
✅ Status muda para: "✅ Pagamento Aprovado!" (verde)
```

**Se Aprovado:**
- ✅ Modal fecha automaticamente
- ✅ Mostra "Pedido recebido!"
- ✅ Abre perfil com novo pedido no histórico

---

## 🐛 O Que Procurar nos Logs

### Browser Console (F12 → Console)

**Sucesso:**
```
✅ Conectando ao Mercado Pago...
✅ PIX gerado com sucesso!
```

**Erro - Backend não conecta:**
```
❌ Erro ao criar pagamento: 
TypeError: fetch failed (ERR_CONNECTION_REFUSED)
```
→ **Solução:** Terminal 1 não está rodando `node server.js`

**Erro - Database:**
```
❌ ECONNREFUSED - MariaDB
```
→ **Solução:** MariaDB não está rodando (inicie o serviço)

### Terminal Backend (node server.js)

**Sucesso:**
```
✅ Conectado ao MariaDB com sucesso!
Servidor rodando na porta 3000!
POST /create-payment
  payment_id: 1234567890123
  status: success
```

**Erro:**
```
❌ Error: connect ECONNREFUSED 127.0.0.1:3306
```
→ MariaDB não está rodando

```
❌ Error: ER_ACCESS_DENIED_FOR_USER
```
→ Credenciais erradas no `.env`

---

## ✅ Checklist de Verificação

- [ ] Backend rodando sem erros
- [ ] Pode fazer login
- [ ] Produtos aparecem  
- [ ] Pode adicionar ao carrinho
- [ ] Consegue acessar checkout
- [ ] PIX modal abre
- [ ] QR Code aparece (não branco)
- [ ] Código PIX aparece (texto)
- [ ] Console mostra `payload_id` (não undefined)
- [ ] Botão "Pagamento Realizado" responde
- [ ] Status muda de cor
- [ ] Pedido aparece em "Meu Perfil"

---

## 📱 Testar QR Code

### Opção 1: Escanear de Verdade
1. Abra app do seu banco
2. Selecione PIX → Escanear QR
3. Aponte para QR da tela
4. Clique em "Confirmar Pagamento"

### Opção 2: Simular (Sem Transferência)
1. Apenas clique em "Pagamento Realizado"
2. Status ficará "Pendente" ⏳
3. Assim que simular no banco, clique novamente

---

## 🔍 Monitorar Mercado Pago Dashboard

1. Acesse: https://www.mercadopago.com.br/business
2. Vá para: **Sistema → Transações**
3. Procure pela ordem `/create-payment`

**Esperado:**
- ✅ Vê pagamento com status "Pendiente" ou "Aprobado"
- ✅ Valor correto: R$ do carrinho
- ✅ Payment ID bate com console

---

## 🆘 Erros Comuns

| Erro | Causa | Solução |
|------|-------|---------|
| `ERR_CONNECTION_REFUSED` | Backend não rodando | `cd backend && node server.js` |
| `ECONNREFUSED 3306` | MariaDB não rodando | Inicie MariaDB (search "Services") |
| QR branco | `qr_code_base64` vazio | Check `.env` Mercado Pago token |
| `undefined` no console | Payment não criou | Verifique resposta em Network tab |
| "Pagamento nunca aprova" | Timeout MP | Usar `/check-payment/:id` manual |

---

## 📡 Ver Requests de Network

**F12 → Network → Fazer pagamento**

Esperado ver:
```
POST http://localhost:3000/create-payment
  Status: 200
  Response: { payment_id, qr_code_base64, pix_code }

GET http://localhost:3000/check-payment/123...
  Status: 200
  Response: { status: "approved" }
```

---

## 🎉 Tudo OK?

Se todos os itens do checklist ✅:

**Sistema pronto para usar com pagamentos REAIS!** 🚀

Próximas melhorias (opcional):
- [ ] Webhook para notificações automáticas
- [ ] Email de confirmação
- [ ] Histórico detalhado
- [ ] Refund/Cancelamento

---

**Dúvidas? Verifique os arquivos:**
- `INSTRUCOES_PAGAMENTO.md` - Guia completo
- `RESUMO_TECNICO.md` - Detalhes técnicos
- `backend/server.js` - Código do backend
- `script.js` - Código do frontend
