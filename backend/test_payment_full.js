// Test melhorado - primeiro busca produtos, depois faz a requisição
const http = require('http');

async function testPayment() {
  // 1. Buscar produtos
  console.log('1️⃣ Buscando produtos disponíveis...\n');
  
  try {
    const productsRes = await new Promise((resolve, reject) => {
      http.get('http://localhost:3000/api/products', (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ data, statusCode: res.statusCode }));
      }).on('error', reject);
    });

    const products = JSON.parse(productsRes.data).data || [];
    console.log(`✅ Encontrados ${products.length} produtos\n`);

    if (products.length === 0) {
      console.error('❌ Nenhum produto no banco de dados!');
      process.exit(1);
    }

    const product = products[0];
    console.log(`📦 Usando produto: ${product.nome} (ID: ${product.id})\n`);

    // 2. Fazer requisição de pagamento
    console.log('2️⃣ Criando pagamento PIX...\n');

    const paymentData = {
      items: [
        { productId: product.id, quantity: 1 }
      ],
      email: 'teste@example.com',
      name: 'Teste Notificacao',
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

    const paymentRes = await new Promise((resolve, reject) => {
      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve({ data, statusCode: res.statusCode }));
      });
      req.on('error', reject);
      req.write(JSON.stringify(paymentData));
      req.end();
    });

    console.log('📥 RESPOSTA DO SERVIDOR:');
    console.log('Status:', paymentRes.statusCode);
    
    try {
      const json = JSON.parse(paymentRes.data);
      console.log(JSON.stringify(json, null, 2));
      
      if (paymentRes.statusCode === 200 && json.success) {
        console.log('\n✅ PAGAMENTO CRIADO COM SUCESSO!');
        console.log('💡 Verifique o Telegram por uma notificação 📦 NOVA ORDEM DE PAGAMENTO');
      }
    } catch (e) {
      console.log('Resposta raw:', paymentRes.data);
    }

  } catch (err) {
    console.error('❌ Erro:', err.message);
  }

  process.exit(0);
}

testPayment();
