// Teste rápido de registro usando http
const http = require('http');

const testUser = {
  nome: 'Usuario Final Teste',
  cpf: '55566677788',
  email: 'usuario.final.2024@teste.com',
  telefone: '11666666666',
  idade: '40',
  endereco: 'Rua Final',
  numero: '999',
  complemento: 'Apartamento 999',
  senha: 'senha999'
};

const data = JSON.stringify(testUser);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data)
  }
};

console.log('Enviando dados via HTTP:', testUser);

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('Resposta:', body);
  });
});

req.on('error', (e) => {
  console.error('Erro na requisição:', e);
});

req.write(data);
req.end();