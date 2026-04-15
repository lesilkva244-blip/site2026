// Test script para testar as notificações
require('dotenv').config();
const { notifyNewOrder, notifyPaymentConfirmed } = require('./telegram-bot');

async function testNotifications() {
  console.log('🧪 Testando notificações do Telegram...\n');
  
  const mockOrder = {
    name: 'João Silva',
    email: 'joao@example.com',
    phone: '(11) 99999-9999',
    product_name: 'Monitor Gamer 144Hz x2, Teclado Mecânico x1',
    total_amount: 1299.90,
    endereco: 'Rua das Flores',
    numero: '123',
    complemento: 'Apt 45',
    bairro: 'Vila Mariana',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '04010-010',
    payment_id: '12345678'
  };

  try {
    console.log('1️⃣ Testando notifyNewOrder...');
    await notifyNewOrder(mockOrder);
    console.log('✅ Teste 1 completo!\n');

    console.log('2️⃣ Testando notifyPaymentConfirmed...');
    await notifyPaymentConfirmed(mockOrder);
    console.log('✅ Teste 2 completo!\n');

    console.log('🎉 Todos os testes passaram!');
  } catch (err) {
    console.error('❌ Erro nos testes:', err);
  }

  process.exit(0);
}

testNotifications();
