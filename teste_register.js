const http = require('http');

const postData = JSON.stringify({
  nome: 'Test User',
  email: `test_user_${Date.now()}@example.com`,
  senha: '123456'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  res.on('data', (chunk) => {
    console.log('Resposta:', chunk.toString());
  });
});

req.on('error', (e) => {
  console.error('Erro:', e);
});

req.write(postData);
req.end();