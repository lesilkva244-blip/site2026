// ==========================================
// SCRIPT PARA OBTER CHAT ID DO TELEGRAM
// ==========================================

require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('❌ TELEGRAM_BOT_TOKEN não definido no .env');
  process.exit(1);
}

console.log('🤖 Bot Token carregado');
console.log('🔄 Iniciando bot para capturar Chat IDs...');
console.log('📝 Envie uma mensagem para o bot no Telegram para ver o Chat ID');
console.log('⏹️  Pressione Ctrl+C para parar');

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const chatType = msg.chat.type;
  const chatName = msg.chat.title || `${msg.chat.first_name} ${msg.chat.last_name || ''}`.trim();

  console.log('\n' + '='.repeat(50));
  console.log('📨 NOVA MENSAGEM RECEBIDA:');
  console.log(`🆔 Chat ID: ${chatId}`);
  console.log(`📂 Tipo: ${chatType}`);
  console.log(`👤 Nome: ${chatName}`);
  console.log(`💬 Mensagem: "${msg.text || '[MÍDIA]'}"`);
  console.log('='.repeat(50));

  if (chatType === 'private') {
    console.log('✅ Este é um chat pessoal - use este Chat ID');
  } else if (chatType === 'group' || chatType === 'supergroup') {
    console.log('✅ Este é um grupo - use este Chat ID para notificações do grupo');
  } else if (chatType === 'channel') {
    console.log('✅ Este é um canal - use este Chat ID para notificações do canal');
  }

  console.log('🔄 Aguardando mais mensagens...\n');
});

bot.on('polling_error', (error) => {
  console.error('❌ Erro de polling:', error.message);
});

process.on('SIGINT', () => {
  console.log('\n⏹️  Parando bot...');
  bot.stopPolling();
  process.exit(0);
});