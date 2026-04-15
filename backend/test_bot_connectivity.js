// Teste simples de conectividade do bot Telegram
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

console.log('Token:', token ? 'DEFINIDO' : 'INDEFINIDO');
console.log('ChatId:', chatId);

if (!token || !chatId) {
  console.error('Token ou ChatId não definidos');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: false }); // Sem polling para teste

async function testBot() {
  try {
    console.log('Testando envio de mensagem...');
    const result = await bot.sendMessage(chatId, '🧪 Teste de conectividade do bot Telegram', { parse_mode: 'Markdown' });
    console.log('✅ Mensagem enviada com sucesso!');
    console.log('Message ID:', result.message_id);
  } catch (err) {
    console.error('❌ Erro ao enviar mensagem:', err.message);
    console.error('Código do erro:', err.code);
    console.error('Descrição:', err.response?.body?.description);
  }
}

testBot();