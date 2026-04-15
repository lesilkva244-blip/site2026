// Test script para fazer uma requisição de pagamento
const http = require('http');

const paymentData = {
  items: [
    { productId: 1, quantity: 1 }
  ],
  email: 'teste@example.com',
  name: 'Teste User',
  phone: '(11) 99999-9999',
  endereco: 'Rua Teste',
  numero: '123',
  complemento: 'Apt 1',
  bairro: 'Centro',
  cidade: 'São Paulo',
  estado: 'SP',
  cep: '01310-100'
};

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/payment/create-pix',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': JSON.stringify(paymentData).length
  }
};

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log('\n📥 RESPOSTA DO SERVIDOR:');
    console.log('Status:', res.statusCode);
    try {
      const json = JSON.parse(data);
      console.log(JSON.stringify(json, null, 2));
    } catch (e) {
      console.log('Resposta raw:', data);
    }
    console.log('\n');
  });
});

req.on('error', (error) => {
  console.error('❌ Erro na requisição:', error);
});

console.log('📤 Enviando requisição de pagamento...');
req.write(JSON.stringify(paymentData));
req.end();
