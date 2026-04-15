// ========== ESTADO GLOBAL ==========
let currentUser = null;
let cart = [];
let favorites = [];

// Produtos
const produtos = [
  { id: 1, categoria: 'tools', nome: 'Unlock Tool Pro', desc: 'Acesso por 6 horas', preco: 0.20, icon: '🔓', rating: 5, popular: true, imagem: 'assets/produto1.png' },
  { id: 2, categoria: 'kits', nome: 'Kit Pro Gaming', desc: 'Setup completo RGB', preco: 299.00, icon: '🎮', rating: 5, popular: true, imagem: 'assets/produto2.png' },
  { id: 3, categoria: 'tools', nome: 'TFM Tool Pro', desc: 'Acesso por 6 horas', preco: 12.00, icon: '⚙️', rating: 4, imagem: 'assets/produto3.png' },
  { id: 4, categoria: 'tools', nome: 'TSM Tool', desc: 'Acesso por 12 horas', preco: 13.00, icon: '🛠️', rating: 4, imagem: 'assets/produto4.png' },
  { id: 5, categoria: 'acessorios', nome: 'Headset Gamer', desc: 'Som envolvente 7.1', preco: 189.00, icon: '🎧', rating: 5, novo: true, imagem: 'assets/produto5.png' },
  { id: 6, categoria: 'acessorios', nome: 'Mouse Wireless', desc: 'Até 2000 DPI', preco: 89.00, icon: '🖱️', rating: 5, imagem: 'assets/produto6.png' },
  { id: 7, categoria: 'premium', nome: 'Premium Pack Anual', desc: '12 meses de acesso total', preco: 499.00, icon: '👑', rating: 5, imagem: 'assets/produto7.png' },
  { id: 8, categoria: 'kits', nome: 'Starter Kit', desc: 'Para iniciantes', preco: 149.00, icon: '🎁', rating: 4, imagem: 'assets/produto8.png' },
];

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', function() {
  console.log('✅ DOM Carregado');
  carregarProdutos();
  carregarProdutosDoBackend();
  carregarCarrinhoDaStorage();
  verificarUsuarioLogado();
  atualizarHeaderUsuario();
  bindAuthEvents();
});

// ========== VERIFICAÇÃO DE USUÁRIO ==========
function verificarUsuarioLogado() {
  const usuario = localStorage.getItem('alec_user');
  if (usuario) {
    currentUser = JSON.parse(usuario);
    console.log('✅ Usuário logado:', currentUser.nome);
    carregarCarrinhoDaStorage(); // Recarregar carrinho do usuário
  } else {
    currentUser = null;
    cart = []; // Limpar carrinho se não há usuário
    atualizarBadgeCarrinho();
  }
}

// ========== HEADER USUÁRIO ==========
function atualizarHeaderUsuario() {
  const botaoUser = document.getElementById('userBtn');
  
  if (!botaoUser) {
    console.error('❌ Botão user não encontrado');
    return;
  }

  if (currentUser) {
    botaoUser.innerHTML = '<i class="fas fa-user-circle"></i>';
    botaoUser.title = currentUser.nome || 'Minha Conta';
    botaoUser.onclick = function() { abrirPerfil(); };
  } else {
    botaoUser.innerHTML = '<i class="fas fa-user"></i>';
    botaoUser.title = 'Fazer Login';
    botaoUser.onclick = function() { abrirModal(); };
  }
}

// ========== MODAIS ==========
function abrirModal() {
  console.log('Abrindo modal de autenticação');
  const modal = document.getElementById('authModal');
  if (modal) {
    modal.classList.add('active');
    mostrarLogin();
    attachAuthClickHandlers();
  }
}

function fecharModal() {
  const modal = document.getElementById('authModal');
  if (modal) modal.classList.remove('active');
}

function fecharCarrinho() {
  const modal = document.getElementById('cartModal');
  if (modal) modal.classList.remove('active');
}

function fecharCheckout() {
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.remove('active');
}

function fecharPerfil() {
  const modal = document.getElementById('profileModal');
  if (modal) modal.classList.remove('active');
}

function fecharPixModal() {
  const modal = document.getElementById('pixModal');
  if (modal) modal.classList.remove('active');
}

// Fechar modal ao clicar fora
document.addEventListener('click', function(e) {
  if (e.target && e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});

// ========== ABAS DE AUTENTICAÇÃO ==========
function mostrarLogin() {
  console.log('Mostrando login');
  const loginForm = document.getElementById('loginForm');
  const registroForm = document.getElementById('registroForm');
  const loginTabBtn = document.getElementById('loginTabBtn');
  const registerTabBtn = document.getElementById('registerTabBtn');

  if (loginForm) {
    loginForm.style.display = 'block';
    loginForm.classList.add('active');
  }
  if (registroForm) {
    registroForm.style.display = 'none';
    registroForm.classList.remove('active');
  }
  if (loginTabBtn) loginTabBtn.classList.add('active');
  if (registerTabBtn) registerTabBtn.classList.remove('active');
}

function mostrarRegistro() {
  console.log('Mostrando registro');
  const loginForm = document.getElementById('loginForm');
  const registroForm = document.getElementById('registroForm');
  const loginTabBtn = document.getElementById('loginTabBtn');
  const registerTabBtn = document.getElementById('registerTabBtn');

  if (loginForm) {
    loginForm.style.display = 'none';
    loginForm.classList.remove('active');
  }
  if (registroForm) {
    registroForm.style.display = 'block';
    registroForm.classList.add('active');
  }
  if (loginTabBtn) loginTabBtn.classList.remove('active');
  if (registerTabBtn) registerTabBtn.classList.add('active');
}

function bindAuthEvents() {
  attachAuthClickHandlers();
}

function attachAuthClickHandlers() {
  const loginButton = document.getElementById('loginBtn');
  const registerButton = document.getElementById('registerBtn');
  const loginTabBtn = document.getElementById('loginTabBtn');
  const registerTabBtn = document.getElementById('registerTabBtn');

  console.log('attachAuthClickHandlers:', {
    loginButton: !!loginButton,
    registerButton: !!registerButton,
    loginTabBtn: !!loginTabBtn,
    registerTabBtn: !!registerTabBtn
  });
  if (loginButton) {
    const styles = window.getComputedStyle(loginButton);
    console.log('loginBtn state:', {
      id: loginButton.id,
      disabled: loginButton.disabled,
      display: styles.display,
      visibility: styles.visibility,
      pointerEvents: styles.pointerEvents,
      width: loginButton.offsetWidth,
      height: loginButton.offsetHeight,
      zIndex: styles.zIndex,
      parentClasses: loginButton.parentElement ? loginButton.parentElement.className : null
    });

    loginButton.type = 'button';
    loginButton.style.pointerEvents = 'auto';
    loginButton.addEventListener('click', function(event) {
      event.preventDefault();
      console.log('loginBtn clicked via listener');
      fazerLogin();
    });
    loginButton.onmousedown = function(event) {
      console.log('loginBtn mousedown');
    };
    loginButton.onclick = function(event) {
      if (event) event.preventDefault();
      console.log('loginBtn clicked via onclick fallback');
      fazerLogin();
    };
  } else {
    console.warn('attachAuthClickHandlers: loginBtn não encontrado');
  }

  if (registerButton) {
    const styles = window.getComputedStyle(registerButton);
    console.log('registerBtn state:', {
      id: registerButton.id,
      disabled: registerButton.disabled,
      display: styles.display,
      visibility: styles.visibility,
      pointerEvents: styles.pointerEvents,
      width: registerButton.offsetWidth,
      height: registerButton.offsetHeight,
      zIndex: styles.zIndex,
      parentClasses: registerButton.parentElement ? registerButton.parentElement.className : null
    });

    registerButton.type = 'button';
    registerButton.style.pointerEvents = 'auto';
    registerButton.addEventListener('click', function(event) {
      event.preventDefault();
      console.log('registerBtn clicked via listener');
      fazerRegistro();
    });
    registerButton.onmousedown = function(event) {
      console.log('registerBtn mousedown');
    };
    registerButton.onclick = function(event) {
      if (event) event.preventDefault();
      console.log('registerBtn clicked via onclick fallback');
      fazerRegistro();
    };
  } else {
    console.warn('attachAuthClickHandlers: registerBtn não encontrado');
  }

  if (loginTabBtn) {
    loginTabBtn.addEventListener('click', function(event) {
      event.preventDefault();
      mostrarLogin();
    });
  } else {
    console.warn('attachAuthClickHandlers: loginTabBtn não encontrado');
  }

  if (registerTabBtn) {
    registerTabBtn.addEventListener('click', function(event) {
      event.preventDefault();
      mostrarRegistro();
    });
  } else {
    console.warn('attachAuthClickHandlers: registerTabBtn não encontrado');
  }
}

// ========== LOGIN ==========
function fazerLogin() {
  console.log('✅ Botão de login clicado!');
  
  const emailInput = document.getElementById('loginEmail');
  const senhaInput = document.getElementById('loginSenha');
  const msgElement = document.getElementById('loginMensagem');
  
  const email = emailInput ? emailInput.value.trim() : '';
  const senha = senhaInput ? senhaInput.value.trim() : '';

  if (!email) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite um email!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!senha) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite uma senha!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  fetch('http://localhost:3000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, senha })
  })
  .then(async response => {
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Erro ao fazer login');
    }
    return data;
  })
  .then(data => {
    currentUser = {
      id: data.user.id,
      nome: data.user.nome,
      email: data.user.email,
      telefone: data.user.telefone || '',
      idade: data.user.idade || '',
      endereco: data.user.endereco || '',
      numero: data.user.numero || '',
      complemento: data.user.complemento || '',
      bairro: data.user.bairro || '',
      cidade: data.user.cidade || '',
      estado: data.user.estado || '',
      cep: data.user.cep || '',
      logado: true,
      dataCriacao: new Date().toISOString()
    };

    localStorage.setItem('alec_user', JSON.stringify(currentUser));
    if (msgElement) {
      msgElement.textContent = '✅ Login realizado com sucesso!';
      msgElement.className = 'form-message success';
    }

    setTimeout(() => {
      fecharModal();
      atualizarHeaderUsuario();
      if (emailInput) emailInput.value = '';
      if (senhaInput) senhaInput.value = '';
    }, 1000);
  })
  .catch(error => {
    console.error('❌ Erro no login:', error);
    if (msgElement) {
      msgElement.textContent = `❌ ${error.message}`;
      msgElement.className = 'form-message error';
    }
  });
}

// ========== REGISTER ==========
function fazerRegistro() {
  console.log('✅ Botão de registro clicado!');
  
  const nomeInput = document.getElementById('regNome');
  const cpfInput = document.getElementById('regCpf');
  const emailInput = document.getElementById('regEmail');
  const telInput = document.getElementById('regTelefone');
  const idadeInput = document.getElementById('regIdade');
  const enderecoInput = document.getElementById('regEndereco');
  const numeroInput = document.getElementById('regNumero');
  const complementoInput = document.getElementById('regComplemento');
  const bairroInput = document.getElementById('regBairro');
  const cidadeInput = document.getElementById('regCidade');
  const estadoInput = document.getElementById('regEstado');
  const cepInput = document.getElementById('regCep');
  const senhaInput = document.getElementById('regSenha');
  const senhaConfirmInput = document.getElementById('regSenhaConfirm');
  const msgElement = document.getElementById('regMensagem');
  const registerBtn = document.getElementById('registerBtn');

  // Desabilitar botão para prevenir cliques múltiplos
  if (registerBtn) {
    registerBtn.disabled = true;
    registerBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Criando conta...';
  }

  const nome = nomeInput ? nomeInput.value.trim() : '';
  const cpf = cpfInput ? cpfInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const telefone = telInput ? telInput.value.trim() : '';
  const idade = idadeInput ? idadeInput.value : '';
  const endereco = enderecoInput ? enderecoInput.value.trim() : '';
  const numero = numeroInput ? numeroInput.value.trim() : '';
  const complemento = complementoInput ? complementoInput.value.trim() : '';
  const bairro = bairroInput ? bairroInput.value.trim() : '';
  const cidade = cidadeInput ? cidadeInput.value.trim() : '';
  const estado = estadoInput ? estadoInput.value.trim() : '';
  const cep = cepInput ? cepInput.value.trim() : '';
  const senha = senhaInput ? senhaInput.value.trim() : '';
  const senhaConfirm = senhaConfirmInput ? senhaConfirmInput.value.trim() : '';

  if (!nome) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite seu nome!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!email) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite seu email!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!telefone) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite seu telefone!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!idade) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite sua idade!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!endereco) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite seu endereço!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!numero) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite o número da casa!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (idade < 18) {
    if (msgElement) {
      msgElement.textContent = '❌ Você deve ter no mínimo 18 anos!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!senha) {
    if (msgElement) {
      msgElement.textContent = '❌ Digite uma senha!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (senha.length < 3) {
    if (msgElement) {
      msgElement.textContent = '❌ Senha deve ter no mínimo 3 caracteres!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (!senhaConfirm) {
    if (msgElement) {
      msgElement.textContent = '❌ Confirme sua senha!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  if (senha !== senhaConfirm) {
    if (msgElement) {
      msgElement.textContent = '❌ As senhas não correspondem!';
      msgElement.className = 'form-message error';
    }
    return;
  }

  fetch('http://localhost:3000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nome, cpf, email, telefone, idade, endereco, numero, complemento, bairro, cidade, estado, cep, senha })
  })
  .then(async response => {
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Erro ao criar usuário');
    }
    return data;
  })
  .then(data => {
    currentUser = {
      id: data.user.id,
      nome: data.user.nome,
      cpf: data.user.cpf || '',
      email: data.user.email,
      telefone: data.user.telefone || '',
      idade: data.user.idade || '',
      endereco: data.user.endereco || '',
      numero: data.user.numero || '',
      complemento: data.user.complemento || '',
      bairro: data.user.bairro || '',
      cidade: data.user.cidade || '',
      estado: data.user.estado || '',
      cep: data.user.cep || '',
      logado: true,
      dataCriacao: new Date().toISOString()
    };

    localStorage.setItem('alec_user', JSON.stringify(currentUser));
    if (msgElement) {
      msgElement.textContent = '✅ Conta criada com sucesso!';
      msgElement.className = 'form-message success';
    }

    setTimeout(() => {
      fecharModal();
      atualizarHeaderUsuario();
      if (nomeInput) nomeInput.value = '';
      if (cpfInput) cpfInput.value = '';
      if (emailInput) emailInput.value = '';
      if (telInput) telInput.value = '';
      if (idadeInput) idadeInput.value = '';
      if (enderecoInput) enderecoInput.value = '';
      if (numeroInput) numeroInput.value = '';
      if (complementoInput) complementoInput.value = '';
      if (senhaInput) senhaInput.value = '';
      if (senhaConfirmInput) senhaConfirmInput.value = '';
    }, 1000);
  })
  .catch(error => {
    console.error('❌ Erro no registro:', error);
    if (msgElement) {
      msgElement.textContent = `❌ ${error.message}`;
      msgElement.className = 'form-message error';
    }
    // Reabilitar botão em caso de erro
    if (registerBtn) {
      registerBtn.disabled = false;
      registerBtn.innerHTML = 'Criar Conta';
    }
  });
}

// ========== LOGOUT ==========
function fazerLogout() {
  currentUser = null;
  localStorage.removeItem('alec_user');
  atualizarHeaderUsuario();
  fecharPerfil();
  location.reload();
}

function abrirSuporte() {
  window.open('https://t.me/suporte_Alec_unlock', '_blank');
}

// ========== PRODUTOS ==========
function carregarProdutos() {
  console.log('Carregando produtos...');
  const grid = document.getElementById('gridProdutos');
  
  if (!grid) {
    console.error('❌ Grid de produtos não encontrado');
    return;
  }

  grid.innerHTML = '';

  produtos.forEach(produto => {
    const stars = '★'.repeat(produto.rating) + '☆'.repeat(5 - produto.rating);
    
    const card = document.createElement('div');
    card.className = 'produto-card';
    card.innerHTML = `
      <div class="produto-img">
        <img src="${produto.imagem}" alt="${produto.nome}" class="produto-imagem">
        ${produto.novo ? '<span class="produto-badge">Novo</span>' : ''}
        ${produto.popular ? '<span class="produto-badge" style="background: #fbbf24; color: #000;">Popular</span>' : ''}
      </div>
      <div class="produto-info">
        <div class="produto-categoria">${produto.categoria}</div>
        <div class="produto-nome">${produto.nome}</div>
        <div class="produto-desc">${produto.desc}</div>
        <div class="produto-rating" style="color: #fbbf24;">${stars}</div>
        <div class="produto-preco">
          <span class="produto-preco-novo">R$ ${produto.preco.toFixed(2)}</span>
        </div>
        <button class="btn-primary full-width" onclick="adicionarAoCarrinho(${produto.id})">
          <i class="fas fa-shopping-cart"></i> Comprar
        </button>
      </div>
    `;
    
    grid.appendChild(card);
  });

  console.log('✅ Produtos carregados: ' + produtos.length);
}

function carregarProdutosDoBackend() {
  fetch('http://localhost:3000/products')
    .then(async response => {
      if (!response.ok) {
        throw new Error('Falha ao carregar produtos do backend');
      }
      const data = await response.json();
      return data.products || [];
    })
    .then(serverProducts => {
      if (serverProducts.length > 0) {
        produtos = serverProducts.map(item => ({
          id: Number(item.id),
          categoria: item.categoria,
          nome: item.nome,
          desc: item.desc || item.descricao || '',
          preco: parseFloat(item.preco),
          icon: item.icon || '📦',
          popular: Boolean(item.popular),
          novo: Boolean(item.novo),
          imagem: item.imagem || 'assets/produto1.png'
        }));

        if (cart.length > 0) {
          cart.forEach(item => {
            const produtoNoServidor = produtos.find(p => p.id === item.id);
            if (produtoNoServidor) {
              item.preco = produtoNoServidor.preco;
            }
          });
          salvarCarrinhoAoStorage();
          atualizarVisualizacaoCarrinho();
        }

        carregarProdutos();
      }
    })
    .catch(error => {
      console.warn('⚠️ Não foi possível carregar produtos do backend:', error);
    });
}

function filtrarCategoria(categoria) {
  console.log('Filtrando categoria:', categoria);
  
  // Atualizar nav links
  document.querySelectorAll('.navbar-bottom .nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  const links = document.querySelectorAll('.navbar-bottom .nav-link');
  links.forEach(link => {
    const text = link.textContent.toLowerCase();
    if (categoria === 'todos' && text.includes('todos')) {
      link.classList.add('active');
    } else if (categoria === 'tools' && text.includes('tools')) {
      link.classList.add('active');
    } else if (categoria === 'kits' && text.includes('kits')) {
      link.classList.add('active');
    } else if (categoria === 'acessorios' && text.includes('acessó')) {
      link.classList.add('active');
    } else if (categoria === 'premium' && text.includes('premium')) {
      link.classList.add('active');
    }
  });

  const grid = document.getElementById('gridProdutos');
  if (!grid) return;
  
  grid.innerHTML = '';

  const filtrados = categoria === 'todos' 
    ? produtos 
    : produtos.filter(p => p.categoria === categoria);

  if (filtrados.length === 0) {
    grid.innerHTML = '<p class="empty-message">Nenhum produto encontrado</p>';
    return;
  }

  filtrados.forEach(produto => {
    const stars = '★'.repeat(produto.rating) + '☆'.repeat(5 - produto.rating);
    
    const card = document.createElement('div');
    card.className = 'produto-card';
    card.innerHTML = `
      <div class="produto-img">
        <span style="font-size: 60px;">${produto.icon}</span>
      </div>
      <div class="produto-info">
        <div class="produto-categoria">${produto.categoria}</div>
        <div class="produto-nome">${produto.nome}</div>
        <div class="produto-desc">${produto.desc}</div>
        <div class="produto-rating" style="color: #fbbf24;">${stars}</div>
        <div class="produto-preco">
          <span class="produto-preco-novo">R$ ${produto.preco.toFixed(2)}</span>
          <span class="produto-preco-old">R$ ${produto.precoAnterior.toFixed(2)}</span>
        </div>
        <button class="btn-primary full-width" onclick="adicionarAoCarrinho(${produto.id})">
          <i class="fas fa-shopping-cart"></i> Comprar
        </button>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

function buscarProdutos() {
  const termo = document.getElementById('searchInput').value.toLowerCase().trim();
  const grid = document.getElementById('gridProdutos');
  
  if (!grid) return;
  
  grid.innerHTML = '';

  if (!termo) {
    carregarProdutos();
    return;
  }

  const encontrados = produtos.filter(p => 
    p.nome.toLowerCase().includes(termo) || 
    p.desc.toLowerCase().includes(termo) ||
    p.categoria.toLowerCase().includes(termo)
  );

  if (encontrados.length === 0) {
    grid.innerHTML = '<p class="empty-message">❌ Nenhum produto encontrado para "' + termo + '"</p>';
    return;
  }

  encontrados.forEach(produto => {
    const stars = '★'.repeat(produto.rating) + '☆'.repeat(5 - produto.rating);
    
    const card = document.createElement('div');
    card.className = 'produto-card';
    card.innerHTML = `
      <div class="produto-img">
        <span style="font-size: 60px;">${produto.icon}</span>
      </div>
      <div class="produto-info">
        <div class="produto-categoria">${produto.categoria}</div>
        <div class="produto-nome">${produto.nome}</div>
        <div class="produto-desc">${produto.desc}</div>
        <div class="produto-rating" style="color: #fbbf24;">${stars}</div>
        <div class="produto-preco">
          <span class="produto-preco-novo">R$ ${produto.preco.toFixed(2)}</span>
          <span class="produto-preco-old">R$ ${produto.precoAnterior.toFixed(2)}</span>
        </div>
        <button class="btn-primary full-width" onclick="adicionarAoCarrinho(${produto.id})">
          <i class="fas fa-shopping-cart"></i> Comprar
        </button>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

function reordenarProdutos() {
  const opcao = document.getElementById('ordenarPor').value;
  let ordenados = [...produtos];

  if (opcao === 'preco-asc') {
    ordenados.sort((a, b) => a.preco - b.preco);
  } else if (opcao === 'preco-desc') {
    ordenados.sort((a, b) => b.preco - a.preco);
  } else if (opcao === 'populares') {
    ordenados.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
  } else if (opcao === 'lancamentos') {
    ordenados.sort((a, b) => (b.novo ? 1 : 0) - (a.novo ? 1 : 0));
  }

  const grid = document.getElementById('gridProdutos');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  ordenados.forEach(produto => {
    const stars = '★'.repeat(produto.rating) + '☆'.repeat(5 - produto.rating);
    
    const card = document.createElement('div');
    card.className = 'produto-card';
    card.innerHTML = `
      <div class="produto-img">
        <span style="font-size: 60px;">${produto.icon}</span>
      </div>
      <div class="produto-info">
        <div class="produto-categoria">${produto.categoria}</div>
        <div class="produto-nome">${produto.nome}</div>
        <div class="produto-desc">${produto.desc}</div>
        <div class="produto-rating" style="color: #fbbf24;">${stars}</div>
        <div class="produto-preco">
          <span class="produto-preco-novo">R$ ${produto.preco.toFixed(2)}</span>
          <span class="produto-preco-old">R$ ${produto.precoAnterior.toFixed(2)}</span>
        </div>
        <button class="btn-primary full-width" onclick="adicionarAoCarrinho(${produto.id})">
          <i class="fas fa-shopping-cart"></i> Comprar
        </button>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

function filtrarPorPreco() {
  const valor = document.getElementById('precoFiltro').value;
  document.getElementById('precoValor').textContent = valor;

  const grid = document.getElementById('gridProdutos');
  if (!grid) return;
  
  grid.innerHTML = '';

  const filtrados = produtos.filter(p => p.preco <= valor);

  if (filtrados.length === 0) {
    grid.innerHTML = '<p class="empty-message">Nenhum produto nesta faixa de preço</p>';
    return;
  }

  filtrados.forEach(produto => {
    const stars = '★'.repeat(produto.rating) + '☆'.repeat(5 - produto.rating);
    
    const card = document.createElement('div');
    card.className = 'produto-card';
    card.innerHTML = `
      <div class="produto-img">
        <span style="font-size: 60px;">${produto.icon}</span>
      </div>
      <div class="produto-info">
        <div class="produto-categoria">${produto.categoria}</div>
        <div class="produto-nome">${produto.nome}</div>
        <div class="produto-desc">${produto.desc}</div>
        <div class="produto-rating" style="color: #fbbf24;">${stars}</div>
        <div class="produto-preco">
          <span class="produto-preco-novo">R$ ${produto.preco.toFixed(2)}</span>
          <span class="produto-preco-old">R$ ${produto.precoAnterior.toFixed(2)}</span>
        </div>
        <button class="btn-primary full-width" onclick="adicionarAoCarrinho(${produto.id})">
          <i class="fas fa-shopping-cart"></i> Comprar
        </button>
      </div>
    `;
    
    grid.appendChild(card);
  });
}

// ========== CARRINHO ==========
function adicionarAoCarrinho(produtoId) {
  const produto = produtos.find(p => p.id === produtoId);
  if (!produto) return;

  const existente = cart.find(item => item.id === produtoId);

  if (existente) {
    existente.quantidade++;
  } else {
    cart.push({
      ...produto,
      quantidade: 1
    });
  }

  salvarCarrinhoAoStorage();
  atualizarBadgeCarrinho();
  mostrarNotificacao('✅ Produto adicionado ao carrinho!');
  console.log('Carrinho:', cart);
}

function atualizarBadgeCarrinho() {
  const badge = document.getElementById('cartBadge');
  const total = cart.reduce((sum, item) => sum + item.quantidade, 0);
  if (badge) badge.textContent = total;
}

function salvarCarrinhoAoStorage() {
  if (currentUser) {
    localStorage.setItem(`alec_cart_${currentUser.id}`, JSON.stringify(cart));
  }
}

function carregarCarrinhoDaStorage() {
  if (currentUser) {
    const saved = localStorage.getItem(`alec_cart_${currentUser.id}`);
    if (saved) {
      cart = JSON.parse(saved);
    } else {
      cart = [];
    }
  } else {
    cart = [];
  }
  atualizarBadgeCarrinho();
}

function abrirCarrinho() {
  if (!currentUser) {
    mostrarNotificacao('❌ Faça login para acessar o carrinho');
    abrirModal();
    return;
  }

  const modal = document.getElementById('cartModal');
  if (modal) {
    modal.classList.add('active');
    atualizarVisualizacaoCarrinho();
  }
}

function atualizarVisualizacaoCarrinho() {
  const container = document.getElementById('cartItems');
  const btnCheckout = document.getElementById('checkoutBtn');
  
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p class="empty-message">🛒 Seu carrinho está vazio</p>';
    if (btnCheckout) btnCheckout.style.display = 'none';
    atualizarSummary(0, 0, 0);
    return;
  }

  if (btnCheckout) btnCheckout.style.display = 'block';
  container.innerHTML = '';

  cart.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <div class="cart-item-img">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.nome}</div>
        <div class="cart-item-price">R$ ${item.preco.toFixed(2)}</div>
        <div class="cart-item-qty">
          <button onclick="mudarQuantidade(${item.id}, -1)">−</button>
          <span>${item.quantidade}</span>
          <button onclick="mudarQuantidade(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removerDoCarrinho(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    `;
    container.appendChild(itemDiv);
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  const frete = 0; // FRETE SEMPRE GRÁTIS
  const desconto = subtotal > 500 ? subtotal * 0.1 : 0;

  atualizarSummary(subtotal, frete, desconto);
}

function atualizarSummary(subtotal, frete, desconto) {
  const total = subtotal + frete - desconto;

  const els = {
    subtotal: document.getElementById('subtotal'),
    frete: document.getElementById('frete'),
    desconto: document.getElementById('desconto'),
    total: document.getElementById('total')
  };

  if (els.subtotal) els.subtotal.textContent = `R$ ${subtotal.toFixed(2)}`;
  if (els.frete) els.frete.textContent = frete === 0 ? 'Grátis' : `R$ ${frete.toFixed(2)}`;
  if (els.desconto) els.desconto.textContent = `R$ ${desconto.toFixed(2)}`;
  if (els.total) els.total.textContent = `R$ ${total.toFixed(2)}`;
}

function mudarQuantidade(produtoId, delta) {
  const item = cart.find(p => p.id === produtoId);
  if (!item) return;

  item.quantidade += delta;
  if (item.quantidade <= 0) {
    removerDoCarrinho(produtoId);
  } else {
    salvarCarrinhoAoStorage();
    atualizarBadgeCarrinho();
    atualizarVisualizacaoCarrinho();
  }
}

function removerDoCarrinho(produtoId) {
  cart = cart.filter(item => item.id !== produtoId);
  salvarCarrinhoAoStorage();
  atualizarBadgeCarrinho();
  atualizarVisualizacaoCarrinho();
  mostrarNotificacao('🗑️ Produto removido do carrinho');
}

function limparCarrinho() {
  cart = [];
  salvarCarrinhoAoStorage();
  atualizarBadgeCarrinho();
}

// ========== CHECKOUT ==========
function irParnoCheckout() {
  fecharCarrinho();
  const modal = document.getElementById('checkoutModal');
  if (modal) {
    modal.classList.add('active');
    atualizarCheckout();
  }
}

function atualizarCheckout() {
  const subtotal = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  const frete = 0; // FRETE SEMPRE GRÁTIS
  const desconto = subtotal > 500 ? subtotal * 0.1 : 0;
  const total = subtotal + frete - desconto;

  let itemsHtml = '';
  cart.forEach(item => {
    itemsHtml += `
      <div class="summary-item">
        ${item.nome} x${item.quantidade} - R$ ${(item.preco * item.quantidade).toFixed(2)}
      </div>
    `;
  });

  const els = {
    summaryItems: document.getElementById('summaryItems'),
    summarySubtotal: document.getElementById('summarySubtotal'),
    summaryFrete: document.getElementById('summaryFrete'),
    summaryTotal: document.getElementById('summaryTotal'),
    checkoutNome: document.getElementById('checkoutNome'),
    checkoutEmail: document.getElementById('checkoutEmail'),
    checkoutTel: document.getElementById('checkoutTel'),
    checkoutEndereco: document.getElementById('checkoutEndereco'),
    checkoutNumero: document.getElementById('checkoutNumero'),
    checkoutComplemento: document.getElementById('checkoutComplemento'),
    checkoutBairro: document.getElementById('checkoutBairro'),
    checkoutCidade: document.getElementById('checkoutCidade'),
    checkoutEstado: document.getElementById('checkoutEstado'),
    checkoutCep: document.getElementById('checkoutCep')
  };

  if (els.summaryItems) els.summaryItems.innerHTML = itemsHtml;
  if (els.summarySubtotal) els.summarySubtotal.textContent = `R$ ${subtotal.toFixed(2)}`;
  if (els.summaryFrete) els.summaryFrete.textContent = frete === 0 ? 'Grátis' : `R$ ${frete.toFixed(2)}`;
  if (els.summaryTotal) els.summaryTotal.textContent = `R$ ${total.toFixed(2)}`;

  // Preencher dados do usuário
  if (currentUser) {
    if (els.checkoutNome) els.checkoutNome.value = currentUser.nome || '';
    if (els.checkoutEmail) els.checkoutEmail.value = currentUser.email || '';
    if (els.checkoutTel) els.checkoutTel.value = currentUser.telefone || '';
    if (els.checkoutEndereco) els.checkoutEndereco.value = currentUser.endereco || '';
    if (els.checkoutNumero) els.checkoutNumero.value = currentUser.numero || '';
    if (els.checkoutComplemento) els.checkoutComplemento.value = currentUser.complemento || '';
    if (els.checkoutBairro) els.checkoutBairro.value = currentUser.bairro || '';
    if (els.checkoutCidade) els.checkoutCidade.value = currentUser.cidade || '';
    if (els.checkoutEstado) els.checkoutEstado.value = currentUser.estado || '';
    if (els.checkoutCep) els.checkoutCep.value = currentUser.cep || '';
  }
}

function selecionarPagamento(tipo) {
  document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('active'));
  
  const labels = document.querySelectorAll('.payment-option');
  labels.forEach(label => {
    const radio = label.querySelector('input[type="radio"]');
    if (radio && radio.value === tipo) {
      label.classList.add('active');
      radio.checked = true;
    }
  });

  const pixEl = document.getElementById('pixPayment');
  const creditoEl = document.getElementById('creditoPayment');
  const debitoEl = document.getElementById('debitoPayment');

  if (pixEl) pixEl.style.display = 'none';
  if (creditoEl) creditoEl.style.display = 'none';
  if (debitoEl) debitoEl.style.display = 'none';

  if (tipo === 'pix' && pixEl) pixEl.style.display = 'flex';
  if (tipo === 'credito' && creditoEl) creditoEl.style.display = 'flex';
  if (tipo === 'debito' && debitoEl) debitoEl.style.display = 'flex';
}

async function processarPagamento() {
  if (!currentUser || !currentUser.id) {
    mostrarNotificacao('❌ Faça login para finalizar a compra.');
    abrirModal();
    return;
  }

  const els = {
    checkoutNome: document.getElementById('checkoutNome'),
    checkoutEmail: document.getElementById('checkoutEmail'),
    checkoutTel: document.getElementById('checkoutTel'),
    checkoutEndereco: document.getElementById('checkoutEndereco'),
    checkoutNumero: document.getElementById('checkoutNumero'),
    checkoutComplemento: document.getElementById('checkoutComplemento'),
    checkoutBairro: document.getElementById('checkoutBairro'),
    checkoutCidade: document.getElementById('checkoutCidade'),
    checkoutEstado: document.getElementById('checkoutEstado'),
    checkoutCep: document.getElementById('checkoutCep'),
    checkoutMessage: document.getElementById('checkoutMessage')
  };

  const nome = els.checkoutNome ? els.checkoutNome.value.trim() : '';
  const email = els.checkoutEmail ? els.checkoutEmail.value.trim() : '';
  const tel = els.checkoutTel ? els.checkoutTel.value.trim() : '';
  const endereco = els.checkoutEndereco ? els.checkoutEndereco.value.trim() : '';
  const numero = els.checkoutNumero ? els.checkoutNumero.value.trim() : '';
  const complemento = els.checkoutComplemento ? els.checkoutComplemento.value.trim() : '';
  const bairro = els.checkoutBairro ? els.checkoutBairro.value.trim() : '';
  const cidade = els.checkoutCidade ? els.checkoutCidade.value.trim() : '';
  const estado = els.checkoutEstado ? els.checkoutEstado.value.trim() : '';
  const cep = els.checkoutCep ? els.checkoutCep.value.trim() : '';

  if (!nome || !email || !tel || !endereco || !numero || !bairro || !cidade || !estado || !cep) {
    if (els.checkoutMessage) {
      els.checkoutMessage.textContent = '❌ Preencha todos os campos de entrega';
      els.checkoutMessage.className = 'form-message error';
    }
    return;
  }

  const tipoPagamento = document.querySelector('input[name="pagamento"]:checked');
  const tipo = tipoPagamento ? tipoPagamento.value : 'pix';

  const subtotal = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  const frete = 0; // FRETE SEMPRE GRÁTIS
  const desconto = subtotal > 500 ? subtotal * 0.1 : 0;
  const total = subtotal + frete - desconto;

  currentUser.nome = nome;
  currentUser.telefone = tel;
  currentUser.endereco = endereco;
  currentUser.numero = numero;
  currentUser.complemento = complemento;
  currentUser.bairro = bairro;
  currentUser.cidade = cidade;
  currentUser.estado = estado;
  currentUser.cep = cep;
  localStorage.setItem('alec_user', JSON.stringify(currentUser));

  try {
    await fetch(`http://localhost:3000/profile/${currentUser.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome,
        telefone: tel,
        idade: currentUser.idade || null,
        endereco,
        numero,
        complemento,
        bairro,
        cidade,
        estado,
        cep,
        cpf: currentUser.cpf || null
      })
    });
  } catch (error) {
    console.warn('⚠️ Falha ao atualizar perfil antes do checkout:', error);
  }

  if (tipo === 'pix') {
    gerarCodigoPix(total, { endereco, numero, complemento, bairro, cidade, estado, cep });
  } else {
    mostrarNotificacao(`✅ Pedido confirmado! Total: R$ ${total.toFixed(2)}`);
    limparCarrinho();
    setTimeout(() => {
      fecharCheckout();
      abrirPerfil();
    }, 1500);
  }
}

function gerarCodigoPix(total, enderecoData = {}) {
  mostrarNotificacao('⏳ Conectando ao Mercado Pago...');
  
  // Calcular quantidade total de itens
  const quantidadeItems = cart.reduce((sum, item) => sum + item.quantidade, 0);
  const nomesProdutos = cart.map(item => item.nome).join(', ');
  
  // Preparar dados para o backend
  const dadosPagamento = {
    items: cart.map(item => ({ productId: item.id, quantity: item.quantidade })),
    name: currentUser?.nome || 'Cliente',
    email: currentUser?.email || 'cliente@alecunlock.com',
    phone: currentUser?.telefone || '11999999999',
    userId: currentUser?.id || null,
    endereco: enderecoData.endereco || currentUser?.endereco || '',
    numero: enderecoData.numero || currentUser?.numero || '',
    complemento: enderecoData.complemento || currentUser?.complemento || '',
    bairro: enderecoData.bairro || currentUser?.bairro || '',
    cidade: enderecoData.cidade || currentUser?.cidade || '',
    estado: enderecoData.estado || currentUser?.estado || '',
    cep: enderecoData.cep || currentUser?.cep || ''
  };

  // Chamar API do backend
  fetch('http://localhost:3000/create-payment', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dadosPagamento)
  })
  .then(async response => {
    const data = await response.json();
    if (!response.ok) {
      const message = data.message || data.error || `Erro HTTP: ${response.status}`;
      throw new Error(message);
    }
    return data;
  })
  .then(data => {
    console.log('✅ Pagamento criado:', data);
    
    // Armazenar payment_id
    window.currentPaymentId = data.payment_id;

    // Gerar QR Code real
    const qrImg = document.getElementById('qrCodeImg');
    if (qrImg) {
      qrImg.style.display = 'block';
      qrImg.onerror = () => {
        console.error('❌ Falha ao carregar imagem do QR, usando fallback do código PIX');
        if (data.pix_code) {
          qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(data.pix_code)}`;
        }
      };

      if (data.qr_code_base64) {
        qrImg.src = `data:image/png;base64,${data.qr_code_base64}`;
      } else if (data.pix_code) {
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(data.pix_code)}`;
      } else {
        console.warn('⚠️ Nenhum QR code retornado pelo backend');
        qrImg.src = '';
      }
    }
    
    // Mostrar código PIX
    const pixCodeEl = document.getElementById('pixCode');
    if (pixCodeEl) {
      pixCodeEl.value = data.pix_code || data.qr_code || '';
      pixCodeEl.style.display = 'block';
    }

    // Esconder status antigo
    const pixStatus = document.getElementById('pixStatus');
    if (pixStatus) pixStatus.style.display = 'none';
    const pixStatusText = document.getElementById('pixStatusText');
    if (pixStatusText) pixStatusText.textContent = '';
    
    // Iniciar timer
    iniciarTimerPix();
    
    fecharCheckout();
    const pixModal = document.getElementById('pixModal');
    if (pixModal) {
      pixModal.classList.add('active');
      pixModal.style.display = 'flex';
    }
    
    // Atualizar indicador de status
    const statusIndicator = document.getElementById('pixConnectionStatus');
    if (statusIndicator) {
      statusIndicator.innerHTML = '<i class="fas fa-globe" style="color: #10b981;"></i> Conectado ao Mercado Pago';
      statusIndicator.style.color = '#10b981';
    }
    
    mostrarNotificacao('✅ QR Code gerado com sucesso!');
    console.log('✅ PIX gerado com payment_id:', window.currentPaymentId);
  })
  .catch(error => {
    console.error('❌ Erro ao criar pagamento:', error);
    const checkoutMessage = document.getElementById('checkoutMessage');
    if (checkoutMessage) {
      checkoutMessage.textContent = `❌ ${error.message}`;
      checkoutMessage.className = 'form-message error';
    }
    mostrarNotificacao(`❌ ${error.message}`);
    fecharCheckout();
  });
}

function iniciarTimerPix() {
  // Limpar timer anterior se existir
  if (window.pixTimerInterval) {
    clearInterval(window.pixTimerInterval);
  }
  
  let timeLeft = 600; // 10 minutos
  const timerEl = document.getElementById('pixTimer');
  const timerBar = document.getElementById('timerBar');
  
  const timerInterval = setInterval(() => {
    timeLeft--;
    const minutos = Math.floor(timeLeft / 60);
    const segundos = timeLeft % 60;
    
    if (timerEl) {
      timerEl.textContent = `${minutos}:${segundos.toString().padStart(2, '0')}`;
    }
    if (timerBar) {
      const percentual = (timeLeft / 600) * 100;
      timerBar.style.width = percentual + '%';
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (timerEl) timerEl.textContent = 'PIX expirado';
      setTimeout(() => fecharPixModal(), 3000);
    }
  }, 1000);
  
  window.pixTimerInterval = timerInterval;
}

function copiarPix() {
  const pixCodeEl = document.getElementById('pixCode');
  if (!pixCodeEl) return;
  
  pixCodeEl.select();
  document.execCommand('copy');
  mostrarNotificacao('✅ Código PIX copiado!');
}

function confirmarPagamentoPix() {
  console.log('🔍 confirmarPagamentoPix chamado');
  console.log('🔍 currentPaymentId:', window.currentPaymentId);
  
  const statusEl = document.getElementById('pixStatus');
  const statusTextEl = document.getElementById('pixStatusText');
  const btnConfirmar = document.getElementById('confirmarPagamentoBtn');
  
  if (btnConfirmar) btnConfirmar.disabled = true;
  
  mostrarNotificacao('⏳ Consultando Mercado Pago...');
  
  // Sempre tentar consultar o backend primeiro se há payment_id
  if (window.currentPaymentId) {
    fetch(`http://localhost:3000/check-payment/${window.currentPaymentId}`)
      .then(response => {
        if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (statusEl && statusTextEl) {
          if (data.status === 'approved' || data.payment_status === 'approved') {
            statusEl.style.display = 'block';
            statusEl.style.background = '#10b981';
            statusEl.style.color = 'white';
            statusTextEl.innerHTML = '✅ Pagamento Confirmado!';
            mostrarNotificacao('✅ Pagamento aprovado pelo Mercado Pago!');
            setTimeout(() => atualizarStatusPagamento(), 2000);
          } else {
            statusEl.style.display = 'block';
            statusEl.style.background = '#fbbf24';
            statusEl.style.color = '#000';
            statusTextEl.innerHTML = '⏳ Pagamento Pendente - Aguarde confirmação';
            mostrarNotificacao('⏳ Pagamento aguardando confirmação');
            if (btnConfirmar) btnConfirmar.disabled = false;
          }
        }
      })
      .catch(error => {
        console.error('❌ Erro ao verificar pagamento:', error);
        // Se backend falhar, mostrar pendente (não simular aprovação)
        if (statusEl && statusTextEl) {
          statusEl.style.display = 'block';
          statusEl.style.background = '#fbbf24';
          statusEl.style.color = '#000';
          statusTextEl.innerHTML = '⏳ Pagamento Pendente - Aguarde confirmação';
          mostrarNotificacao('⏳ Não foi possível verificar. Aguarde confirmação do banco.');
          if (btnConfirmar) btnConfirmar.disabled = false;
        }
      });
  } else {
    console.warn('⚠️ Nenhum payment_id encontrado');
    if (statusEl && statusTextEl) {
      statusEl.style.display = 'block';
      statusEl.style.background = '#ef4444';
      statusEl.style.color = '#fff';
      statusTextEl.innerHTML = '❌ Erro: Nenhum código de pagamento encontrado';
      mostrarNotificacao('❌ Erro interno. Tente novamente.');
      if (btnConfirmar) btnConfirmar.disabled = false;
    }
  }
}

function atualizarStatusPagamento() {
  // Esta função é chamada apenas após confirmação do banco
  const subtotal = cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
  const frete = 0; // FRETE SEMPRE GRÁTIS
  const desconto = subtotal > 500 ? subtotal * 0.1 : 0;
  const total = subtotal + frete - desconto;

  const pedidoId = 'PED-' + Date.now();
  const dataPagamento = new Date().toLocaleString('pt-BR');

  // FECHAR MODAL PIX IMEDIATAMENTE quando aprovado
  fecharPixModal();

  // Mostrar mensagem de sucesso grande
  mostrarNotificacao('🎉 PAGAMENTO APROVADO! Seu pedido foi confirmado com sucesso!');

  // Salvar pedido no histórico
  let pedidos = JSON.parse(localStorage.getItem('alec_pedidos')) || [];
  pedidos.push({
    id: pedidoId,
    data: dataPagamento,
    total: total,
    status: 'Pagamento Aprovado ✅',
    itens: cart.length
  });
  localStorage.setItem('alec_pedidos', JSON.stringify(pedidos));

  // Atualizar a mensagem de status do perfil
  const profileMsg = document.getElementById('profileMessage');
  if (profileMsg) {
    profileMsg.innerHTML = `✅ ${pedidoId} - Aprovado em ${dataPagamento}<br>Total: R$ ${total.toFixed(2)}`;
    profileMsg.className = 'form-message success';
  }

  limparCarrinho();

  // Abrir perfil mais rápido (1 segundo em vez de 2)
  setTimeout(() => {
    abrirPerfil();
    carregarPedidos();
  }, 1000);
}

// ========== PERFIL ==========
function abrirPerfil() {
  if (!currentUser) {
    mostrarNotificacao('❌ Faça login primeiro');
    abrirModal();
    return;
  }

  const modal = document.getElementById('profileModal');
  if (modal) {
    modal.classList.add('active');
    preencherPerfil();
    // Se abrir após um pagamento, mostrar aba de pedidos
    setTimeout(() => mostrarAbaPerfil('pedidos'), 300);
  }
}

function preencherPerfil() {
  const els = {
    perfilNome: document.getElementById('perfilNome'),
    perfilEmail: document.getElementById('perfilEmail'),
    perfilTel: document.getElementById('perfilTel'),
    perfilIdade: document.getElementById('perfilIdade'),
    perfilEndereco: document.getElementById('perfilEndereco'),
    perfilNumero: document.getElementById('perfilNumero'),
    perfilComplemento: document.getElementById('perfilComplemento'),
    perfilBairro: document.getElementById('perfilBairro'),
    perfilCidade: document.getElementById('perfilCidade'),
    perfilEstado: document.getElementById('perfilEstado'),
    perfilCep: document.getElementById('perfilCep')
  };

  if (currentUser) {
    if (els.perfilNome) els.perfilNome.value = currentUser.nome || '';
    if (els.perfilEmail) els.perfilEmail.value = currentUser.email || '';
    if (els.perfilTel) els.perfilTel.value = currentUser.telefone || '';
    if (els.perfilIdade) els.perfilIdade.value = currentUser.idade || '';
    if (els.perfilEndereco) els.perfilEndereco.value = currentUser.endereco || '';
    if (els.perfilNumero) els.perfilNumero.value = currentUser.numero || '';
    if (els.perfilComplemento) els.perfilComplemento.value = currentUser.complemento || '';
    if (els.perfilBairro) els.perfilBairro.value = currentUser.bairro || '';
    if (els.perfilCidade) els.perfilCidade.value = currentUser.cidade || '';
    if (els.perfilEstado) els.perfilEstado.value = currentUser.estado || '';
    if (els.perfilCep) els.perfilCep.value = currentUser.cep || '';
  }

  mostrarAbaPerfil('dados');
}

function mostrarAbaPerfil(aba) {
  document.querySelectorAll('.profile-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.profile-tabs .tab-btn').forEach(el => el.classList.remove('active'));

  const buttons = document.querySelectorAll('.profile-tabs .tab-btn');
  
  if (aba === 'dados') {
    const abaDados = document.getElementById('abaDados');
    if (abaDados) abaDados.classList.add('active');
    if (buttons[0]) buttons[0].classList.add('active');
  } else if (aba === 'pedidos') {
    const abaPedidos = document.getElementById('abaPedidos');
    if (abaPedidos) abaPedidos.classList.add('active');
    carregarPedidos();
    if (buttons[1]) buttons[1].classList.add('active');
  } else if (aba === 'endereco') {
    const abaEndereco = document.getElementById('abaEndereco');
    if (abaEndereco) abaEndereco.classList.add('active');
    carregarEnderecos();
    if (buttons[2]) buttons[2].classList.add('active');
  }
}

async function salvarPerfil() {
  const els = {
    perfilNome: document.getElementById('perfilNome'),
    perfilTel: document.getElementById('perfilTel'),
    perfilIdade: document.getElementById('perfilIdade'),
    perfilEndereco: document.getElementById('perfilEndereco'),
    perfilNumero: document.getElementById('perfilNumero'),
    perfilComplemento: document.getElementById('perfilComplemento'),
    perfilBairro: document.getElementById('perfilBairro'),
    perfilCidade: document.getElementById('perfilCidade'),
    perfilEstado: document.getElementById('perfilEstado'),
    perfilCep: document.getElementById('perfilCep')
  };

  if (!currentUser || !currentUser.id) {
    mostrarNotificacao('❌ Faça login antes de salvar o perfil.');
    return;
  }

  if (els.perfilNome) currentUser.nome = els.perfilNome.value;
  if (els.perfilTel) currentUser.telefone = els.perfilTel.value;
  if (els.perfilIdade) currentUser.idade = els.perfilIdade.value;
  if (els.perfilEndereco) currentUser.endereco = els.perfilEndereco.value;
  if (els.perfilNumero) currentUser.numero = els.perfilNumero.value;
  if (els.perfilComplemento) currentUser.complemento = els.perfilComplemento.value;
  if (els.perfilBairro) currentUser.bairro = els.perfilBairro.value;
  if (els.perfilCidade) currentUser.cidade = els.perfilCidade.value;
  if (els.perfilEstado) currentUser.estado = els.perfilEstado.value;
  if (els.perfilCep) currentUser.cep = els.perfilCep.value;

  localStorage.setItem('alec_user', JSON.stringify(currentUser));
  atualizarHeaderUsuario();

  try {
    await fetch(`http://localhost:3000/profile/${currentUser.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome: currentUser.nome,
        telefone: currentUser.telefone,
        idade: currentUser.idade || null,
        endereco: currentUser.endereco,
        numero: currentUser.numero,
        complemento: currentUser.complemento,
        bairro: currentUser.bairro,
        cidade: currentUser.cidade,
        estado: currentUser.estado,
        cep: currentUser.cep,
        cpf: currentUser.cpf || null
      })
    });
    mostrarNotificacao('✅ Perfil atualizado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao salvar perfil:', error);
    mostrarNotificacao('⚠️ Perfil atualizado localmente, mas não foi salvo no servidor.');
  }
}

function carregarPedidos() {
  const lista = document.getElementById('listaPedidos');
  if (!lista) return;

  if (currentUser && currentUser.id) {
    lista.innerHTML = '<p class="empty-message">Carregando pedidos...</p>';
    fetch(`http://localhost:3000/orders?userId=${currentUser.id}`)
      .then(async response => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Não foi possível carregar pedidos');
        }
        return data.orders || [];
      })
      .then(orders => {
        if (!orders || orders.length === 0) {
          lista.innerHTML = '<p class="empty-message">📦 Nenhum pedido realizado ainda</p>';
          return;
        }

        lista.innerHTML = '';
        orders.forEach(order => {
          const statusColor = order.status === 'paid' ? '#10b981' :
                              order.status === 'pending' ? '#fbbf24' : '#ef4444';
          const pedidoEl = document.createElement('div');
          pedidoEl.className = 'summary-item';
          pedidoEl.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 6px;">
              <div>
                <strong>${order.id}</strong><br>
                <small>${new Date(order.created_at).toLocaleString('pt-BR')}</small><br>
                <small>${order.quantity} item(ns) - R$ ${parseFloat(order.total_amount).toFixed(2)}</small>
              </div>
              <span style="color: ${statusColor}; font-weight: 600;">${order.status === 'paid' ? 'Pagamento Aprovado ✅' : order.status === 'pending' ? 'Pendente' : order.status}</span>
            </div>
          `;
          lista.appendChild(pedidoEl);
        });
      })
      .catch(error => {
        console.error('❌ Erro ao buscar pedidos:', error);
        lista.innerHTML = '<p class="empty-message">❌ Falha ao carregar pedidos</p>';
      });
  } else {
    const pedidos = JSON.parse(localStorage.getItem('alec_pedidos')) || [];
    if (pedidos.length === 0) {
      lista.innerHTML = '<p class="empty-message">📦 Nenhum pedido realizado ainda</p>';
      return;
    }

    lista.innerHTML = '';
    pedidos.reverse().forEach(pedido => {
      const statusColor = pedido.status.includes('Confirmado') ? '#10b981' : 
                         pedido.status.includes('Processando') ? '#fbbf24' : '#ef4444';
      const pedidoEl = document.createElement('div');
      pedidoEl.className = 'summary-item';
      pedidoEl.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: rgba(0,0,0,0.2); border-radius: 6px;">
          <div>
            <strong>${pedido.id}</strong><br>
            <small>${pedido.data}</small><br>
            <small>${pedido.itens} item(ns) - R$ ${pedido.total.toFixed(2)}</small>
          </div>
          <span style="color: ${statusColor}; font-weight: 600;">${pedido.status}</span>
        </div>
      `;
      lista.appendChild(pedidoEl);
    });
  }
}

function carregarEnderecos() {
  const lista = document.getElementById('listaEnderecos');
  if (!lista) return;

  if (currentUser && currentUser.endereco) {
    lista.innerHTML = `
      <div class="summary-item" style="padding: 18px;">
        <strong>Endereço principal</strong><br>
        ${currentUser.endereco}, ${currentUser.numero}${currentUser.complemento ? ', ' + currentUser.complemento : ''}<br>
        ${currentUser.bairro || ''} - ${currentUser.cidade || ''}${currentUser.estado ? '/' + currentUser.estado : ''}<br>
        CEP: ${currentUser.cep || 'Não informado'}
      </div>
    `;
  } else {
    lista.innerHTML = '<p class="empty-message">Nenhum endereço salvo ainda</p>';
  }
}

function novoEndereco() {
  mostrarNotificacao('📍 Edite seu endereço no perfil e ele será usado no checkout.');
}

function abrirFavoritos() {
  mostrarNotificacao('❤️ Você tem ' + favorites.length + ' favoritos');
}

// ========== NOTIFICAÇÕES ==========
function mostrarNotificacao(mensagem) {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #7c3aed, #6d28d9);
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    z-index: 2000;
    font-weight: 600;
    max-width: 300px;
    animation: slideUp 0.3s ease;
  `;
  notif.textContent = mensagem;

  document.body.appendChild(notif);

  setTimeout(() => {
    notif.style.animation = 'slideDown 0.3s ease';
    setTimeout(() => notif.remove(), 300);
  }, 3000);
}

// Estilos de animação
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from { transform: translateY(100px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  @keyframes slideDown {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(100px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Expor funções para chamadas inline ou depuração
window.fazerLogin = fazerLogin;
window.fazerRegistro = fazerRegistro;
window.mostrarLogin = mostrarLogin;
window.mostrarRegistro = mostrarRegistro;
window.abrirModal = abrirModal;
window.fecharModal = fecharModal;
window.abrirCarrinho = abrirCarrinho;
window.abrirFavoritos = abrirFavoritos;
window.abrirPerfil = abrirPerfil;
window.fazerLogout = fazerLogout;
window.bindAuthEvents = bindAuthEvents;

// ========== ENTER KEY SEARCH ==========
document.addEventListener('keypress', function(e) {
  if (e.key === 'Enter' && e.target.id === 'searchInput') {
    buscarProdutos();
  }
});

document.body.addEventListener('click', function(event) {
  if (event.target.closest('#loginBtn')) {
    console.log('global detector: loginBtn clicked');
  }
  if (event.target.closest('#registerBtn')) {
    console.log('global detector: registerBtn clicked');
  }
});

console.log('✅ Script carregado com sucesso!');

// Tornar funções disponíveis para chamadas inline
window.fazerLogin = fazerLogin;
window.fazerRegistro = fazerRegistro;
window.abrirModal = abrirModal;
window.mostrarLogin = mostrarLogin;
window.mostrarRegistro = mostrarRegistro;
window.abrirCarrinho = abrirCarrinho;
window.abrirFavoritos = abrirFavoritos;
window.abrirPerfil = abrirPerfil;
window.fazerLogout = fazerLogout;
