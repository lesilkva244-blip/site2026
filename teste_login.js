const http = require('http');

const postData = JSON.stringify({
  identifier: 'test_user_1775613479890@example.com',
  senha: '123456'
});

const options = {
  hostname: '127.0.0.1',
  port: 3000,
  path: '/api/auth/login',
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