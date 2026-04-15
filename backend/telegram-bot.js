// ==========================================
// BOT TELEGRAM - GERENCIAR PRODUTOS
// ==========================================

const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;
<<<<<<< HEAD
const chatId = process.env.TELEGRAM_CHAT_ID;

const bot = new TelegramBot(token, { polling: true });
=======
const chatId = process.env.TELEGRAM_CHAT_ID || process.env.CHAT_ID || process.env.TELEGRAM_CHATID;

let bot = null;
if (token) {
  bot = new TelegramBot(token, { polling: true });

  bot.on('polling_error', async (err) => {
    console.error('❌ Telegram polling error:', err);

    if (err.code === 'ETELEGRAM' && err.response && err.response.statusCode === 409) {
      console.error('❌ Conflito de polling detectado: outro processo já está usando o mesmo bot token.');
      console.error('❗ Pare o outro bot ou use uma configuração webhook/sem polling para este bot.');
      try {
        await bot.stopPolling(true);
        console.log('✅ Polling interrompido após conflito.');
      } catch (stopErr) {
        console.error('❌ Erro ao interromper polling após conflito:', stopErr);
      }
    }
  });
} else {
  bot = {
    onText: () => {},
    on: () => {},
    onPhoto: () => {},
    sendMessage: async () => {
      console.error('❌ Bot Telegram não inicializado: TELEGRAM_BOT_TOKEN ausente');
    },
    getFile: async () => {
      throw new Error('Bot Telegram não inicializado');
    }
  };
  console.error('❌ TELEGRAM_BOT_TOKEN não está definido! O bot Telegram não pode iniciar.');
}
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac

// Estado temporário do usuário
const userStates = new Map();

async function buildTelegramFileUrl(fileId) {
  try {
    const file = await bot.getFile(fileId);
    return `https://api.telegram.org/file/bot${token}/${file.file_path}`;
  } catch (err) {
    console.error('Erro ao obter arquivo do Telegram:', err);
    return null;
  }
}

// Interface para criar produto
const ProductCreator = {
  start(userId) {
    userStates.set(userId, {
      step: 'nome',
      data: {}
    });
    
    bot.sendMessage(userId, `
🛍️ *CRIAR NOVO PRODUTO*

Vamos criar um novo produto! Siga os passos:

*Passo 1:* Nome do produto
Envie o nome do produto (ex: Monitor Gamer 144Hz)
    `, { parse_mode: 'Markdown' });
  },

  async handleMessage(userId, text, chatId_from) {
    const state = userStates.get(userId);
    
    if (!state) return;

    switch (state.step) {
      case 'nome':
        state.data.nome = text;
        state.step = 'preco';
        bot.sendMessage(userId, `
✅ Nome: *${text}*

*Passo 2:* Preço do produto
Envie o preço (ex: 299.90)
        `, { parse_mode: 'Markdown' });
        break;

      case 'preco':
        if (!/^\d+([.,]\d{2})?$/.test(text.replace(/,/, '.'))) {
          bot.sendMessage(userId, '❌ Preço inválido. Envie no formato: 299.90');
          return;
        }
        state.data.preco = parseFloat(text.replace(',', '.'));
        state.step = 'categoria';
        bot.sendMessage(userId, `
✅ Preço: *R$ ${text}*

*Passo 3:* Categoria
Escolha uma categoria:
/categoria_tools - Ferramentas
/categoria_kits - Kits
/categoria_acessorios - Acessórios
/categoria_premium - Premium
        `, { parse_mode: 'Markdown' });
        break;

      case 'categoria':
        // Categorias são tratadas por comandos
        break;

      case 'descricao':
        state.data.descricao = text;
        state.step = 'imagem1';
        bot.sendMessage(userId, `
✅ Descrição: *${text.substring(0, 50)}...*

*Passo 4:* Imagem 1 (Link ou foto)
Envie o link da imagem ou envie uma foto
        `, { parse_mode: 'Markdown' });
        break;

      case 'imagem1':
        // Será tratado por handlePhoto ou link
        break;

      case 'imagem2':
        // Será tratado por handlePhoto ou link
        break;

      case 'imagem_capa':
        // Será tratado por handlePhoto ou link
        break;
    }

    userStates.set(userId, state);
  },

  async handlePhoto(userId, photo) {
    const state = userStates.get(userId);
    if (!state) return;

    const photoFileId = photo[photo.length - 1].file_id;
    const photoUrl = await buildTelegramFileUrl(photoFileId);
    const imageUrl = photoUrl || `https://api.telegram.org/file/bot${token}/${photoFileId}`;

    if (state.step === 'imagem1') {
      state.data.imagem1 = imageUrl;
      state.step = 'imagem2';
      bot.sendMessage(userId, `
✅ Imagem 1 recebida!

*Passo 5:* Imagem 2 (Link ou foto)
Envie o link ou a foto
      `, { parse_mode: 'Markdown' });
    } else if (state.step === 'imagem2') {
      state.data.imagem2 = imageUrl;
      state.step = 'imagem_capa';
      bot.sendMessage(userId, `
✅ Imagem 2 recebida!

*Passo 6:* Imagem de Capa (Link ou foto)
Envie o link ou a foto principal
      `, { parse_mode: 'Markdown' });
    } else if (state.step === 'imagem_capa') {
      state.data.imagem_capa = imageUrl;
      state.step = 'revisar';
      
      // Preparar resumo
      const resumo = `
📦 *REVISAR PRODUTO*

*Nome:* ${state.data.nome}
*Preço:* R$ ${state.data.preco.toFixed(2)}
*Categoria:* ${state.data.categoria}
*Descrição:* ${state.data.descricao}

Imagens: ✅ (3 enviadas)

Tudo correto?
/confirmar_produto - Sim, criar!
/cancelar_produto - Não, cancelar
      `;
      
      bot.sendMessage(userId, resumo, { parse_mode: 'Markdown' });
    }

    userStates.set(userId, state);
  },

  async handleLink(userId, text) {
    const state = userStates.get(userId);
    if (!state) return;

    if (state.step === 'imagem1') {
      state.data.imagem1 = text;
      state.step = 'imagem2';
      bot.sendMessage(userId, `
✅ Imagem 1 (link): ${text}

*Passo 5:* Imagem 2
Envie o link ou foto
      `);
    } else if (state.step === 'imagem2') {
      state.data.imagem2 = text;
      state.step = 'imagem_capa';
      bot.sendMessage(userId, `
✅ Imagem 2 (link): ${text}

*Passo 6:* Imagem de Capa
Envie o link ou foto
      `);
    } else if (state.step === 'imagem_capa') {
      state.data.imagem_capa = text;
      state.step = 'revisar';
      
      const resumo = `
📦 *REVISAR PRODUTO*

*Nome:* ${state.data.nome}
*Preço:* R$ ${state.data.preco.toFixed(2)}
*Categoria:* ${state.data.categoria}
*Descrição:* ${state.data.descricao}

Imagens: ✅ (3 enviadas)

Tudo correto?
/confirmar_produto - Sim, criar!
/cancelar_produto - Não, cancelar
      `;
      
      bot.sendMessage(userId, resumo, { parse_mode: 'Markdown' });
    }

    userStates.set(userId, state);
  }
};

// ==================== HANDLERS ====================

// Comando: /novoproduto
bot.onText(/\/novoproduto/, (msg) => {
  const userId = msg.from.id;
  bot.sendChatAction(userId, 'typing');
  ProductCreator.start(userId);
});

// Comandos de categoria
bot.onText(/\/categoria_(.+)/, (msg, match) => {
  const userId = msg.from.id;
  const categoria = match[1];
  const state = userStates.get(userId);

  if (!state || state.step !== 'categoria') {
    bot.sendMessage(userId, '❌ Impossível configurar categoria agora.');
    return;
  }

  const categorias = {
    tools: 'Ferramentas',
    kits: 'Kits',
    acessorios: 'Acessórios',
    premium: 'Premium'
  };

  if (!categorias[categoria]) {
    bot.sendMessage(userId, '❌ Categoria inválida.');
    return;
  }

  state.data.categoria = categoria;
  state.step = 'descricao';

  bot.sendMessage(userId, `
✅ Categoria: *${categorias[categoria]}*

*Passo 3.5:* Descrição (opcional)
Envie uma descrição do produto (max 200 caracteres)
  `, { parse_mode: 'Markdown' });

  userStates.set(userId, state);
});

// Comando: /confirmar_produto
bot.onText(/\/confirmar_produto/, async (msg) => {
  const userId = msg.from.id;
  const state = userStates.get(userId);

  if (!state || !state.data.nome || !state.data.preco) {
    bot.sendMessage(userId, '❌ Dados incompletos.');
    return;
  }

  try {
    // Mandar para o servidor salvar
    const response = await fetch('http://localhost:3000/api/products/criar-via-telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId,
        ...state.data
      })
    });

    const result = await response.json();

    if (result.success) {
      bot.sendMessage(userId, `
✅ *PRODUTO CRIADO COM SUCESSO!*

🆔 ID: ${result.productId}
📦 ${state.data.nome}
💰 R$ ${state.data.preco.toFixed(2)}

Seu produto está disponível no site!
      `, { parse_mode: 'Markdown' });

      // Notificar grupo
      bot.sendMessage(chatId, `
🟢 NOVO PRODUTO CRIADO

📦 ${state.data.nome}
💰 R$ ${state.data.preco.toFixed(2)}
📂 ${state.data.categoria}
👤 Criador: ${msg.from.first_name}
      `, { parse_mode: 'Markdown' });

      userStates.delete(userId);
    } else {
      bot.sendMessage(userId, `❌ Erro ao criar: ${result.message}`);
    }
  } catch (err) {
    console.error('Erro ao confirmar produto:', err);
    bot.sendMessage(userId, '❌ Erro ao criar produto. Tente novamente.');
  }
});

// Comando: /cancelar_produto
bot.onText(/\/cancelar_produto/, (msg) => {
  const userId = msg.from.id;
  userStates.delete(userId);
  bot.sendMessage(userId, '❌ Criação de produto cancelada.');
});

// Mensagens de texto
bot.on('message', (msg) => {
  const userId = msg.from.id;
  const text = msg.text;

  // Ignorar comandos já tratados
  if (text && text.startsWith('/')) return;

  const state = userStates.get(userId);
  if (!state) return;

  // Verificar se é link
  if (text && (text.startsWith('http://') || text.startsWith('https://'))) {
    ProductCreator.handleLink(userId, text);
  } else if (text && state.step !== 'foto') {
    ProductCreator.handleMessage(userId, text, msg.chat.id);
  }
});

// Fotos
bot.on('photo', (msg) => {
  const userId = msg.from.id;
  ProductCreator.handlePhoto(userId, msg.photo);
});

// Comando: /start
bot.onText(/\/start/, (msg) => {
  const userId = msg.from.id;
  bot.sendMessage(userId, `
👋 *BEM-VINDO AO BOT ALEC UNLOCK*

Comandos disponíveis:
/novoproduto - Criar um novo produto
/meus_produtos - Ver seus produtos
/ajuda - Mostrar ajuda

Para começar, use: /novoproduto
  `, { parse_mode: 'Markdown' });
});

// Comando: /ajuda
bot.onText(/\/ajuda/, (msg) => {
  bot.sendMessage(msg.from.id, `
📖 *AJUDA*

1️⃣ *Criar Produto*
/novoproduto - Inicia o processo de criação

2️⃣ *Durante a Criação*
- Forneça: nome, preço, categoria, descrição, 3 imagens
- Imagens podem ser links ou fotos
- Use /cancelar_produto para desistir

3️⃣ *Após Criar*
- Seu produto aparece no site automaticamente
- Você recebe confirmação por aqui

Dúvidas? Entre em contato com o suporte!
  `, { parse_mode: 'Markdown' });
});

// ==========================================
// FUNÇÕES DE NOTIFICAÇÃO
// ==========================================

async function notifyNewOrder(orderData) {
  try {
    console.log('📤 Tentando enviar notificação de nova ordem...');
    console.log('chatId:', chatId);
    console.log('token:', token ? '✓' : '❌ UNDEFINED');
    
    if (!chatId) {
      console.error('❌ TELEGRAM_CHAT_ID não está definido!');
      return;
    }
    
    if (!token) {
      console.error('❌ TELEGRAM_BOT_TOKEN não está definido!');
      return;
    }

    const message = `
📦 *NOVA ORDEM DE PAGAMENTO*

👤 *Cliente:* ${orderData.name}
📧 *Email:* ${orderData.email}
📱 *Telefone:* ${orderData.phone || 'Não informado'}

🛒 *Produtos:*
${orderData.product_name}

💰 *Valor Total:* R$ ${orderData.total_amount.toFixed(2)}

🏠 *Endereço:*
${orderData.endereco || 'Não informado'}, ${orderData.numero || 'S/N'} 
${orderData.complemento ? `Complemento: ${orderData.complemento}\n` : ''}
${orderData.bairro || ''} - ${orderData.cidade || ''} - ${orderData.estado || ''}
📮 CEP: ${orderData.cep || 'Não informado'}

⏰ *Status:* Pendente de pagamento
💳 *ID Pagamento:* ${orderData.payment_id}

🔗 *Link para verificar:* /verificar_pagamento_${orderData.payment_id}
    `;
    
    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    console.log('✅ Notificação de nova ordem enviada ao Telegram');
  } catch (err) {
    console.error('❌ Erro ao enviar notificação de ordem:', err.message);
  }
}

async function notifyPaymentConfirmed(orderData) {
  try {
    console.log('📤 Tentando enviar notificação de pagamento confirmado...');
    console.log('chatId:', chatId);
    console.log('token:', token ? '✓' : '❌ UNDEFINED');
    
    if (!chatId) {
      console.error('❌ TELEGRAM_CHAT_ID não está definido!');
      return;
    }
    
    if (!token) {
      console.error('❌ TELEGRAM_BOT_TOKEN não está definido!');
      return;
    }

    const message = `
✅ *PAGAMENTO CONFIRMADO!*

👤 *Cliente:* ${orderData.name}
📧 *Email:* ${orderData.email}

🛒 *Produtos:*
${orderData.product_name}

💰 *Valor Recebido:* R$ ${orderData.total_amount.toFixed(2)}

⏰ *Status:* PAGO ✓

📦 *Próximo Passo:* Preparar para envio

💳 *ID Pagamento:* ${orderData.payment_id}
    `;
    
    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
    console.log('✅ Notificação de pagamento confirmado enviada ao Telegram');
  } catch (err) {
    console.error('❌ Erro ao enviar notificação de pagamento:', err.message);
  }
}

console.log('✅ Bot Telegram iniciado!');

module.exports = { bot, userStates, ProductCreator, notifyNewOrder, notifyPaymentConfirmed };
