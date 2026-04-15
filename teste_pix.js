const http = require('http');

const postData = JSON.stringify({
  items: [
    { productId: 1, quantity: 1 }
  ],
  email: 'test@example.com',
  name: 'Test User',
  phone: '11999999999',
  userId: 4,
  endereco: 'Rua Teste',
  numero: '123',
  complemento: '',
  bairro: 'Centro',
  cidade: 'São Paulo',
  estado: 'SP',
  cep: '01000-000'
});

const options = {
  hostname: '127.0.0.1',
  port: 3000,
  path: '/api/payment/create-pix',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`status: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log('body:', chunk.toString());
  });
});

req.on('error', (e) => {
  console.error('error:', e);
});

req.write(postData);
req.end();