// =====================================================
// ALEC UNLOCK - APP PRINCIPAL
// =====================================================

const API = {
  BASE_URL: 'http://localhost:3000/api',

  // Autenticação
  async register(data) {
    return fetch(`${this.BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json());
  },

  async login(identifier, senha) {
    return fetch(`${this.BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, senha })
    }).then(r => r.json());
  },

  // Produtos
  async getProducts() {
    return fetch(`${this.BASE_URL}/products`)
      .then(r => r.json());
  },

  async getProduct(id) {
    return fetch(`${this.BASE_URL}/products/${id}`)
      .then(r => r.json());
  },

  // Usuário
  async getUser(userId) {
    return fetch(`${this.BASE_URL}/user/${userId}`)
      .then(r => r.json());
  },

  async updateUser(userId, data) {
    return fetch(`${this.BASE_URL}/user/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json());
  },

  // Pagamento
  async createPixPayment(data) {
<<<<<<< HEAD
    return fetch(`${this.BASE_URL}/payment/create-pix`, {
=======
    return fetch(`${this.BASE_URL}/pagamentos/create`, {
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json());
  },

  async checkPayment(paymentId) {
<<<<<<< HEAD
    return fetch(`${this.BASE_URL}/payment/check/${paymentId}`)
=======
    return fetch(`${this.BASE_URL}/status-pagamento/${paymentId}`)
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      .then(r => r.json());
  },

  // Pedidos
  async getOrders(userId) {
    return fetch(`${this.BASE_URL}/orders/${userId}`)
      .then(r => r.json());
  },

<<<<<<< HEAD
=======
  async getPaymentHistory(userId) {
    return fetch(`${this.BASE_URL}/historico/${userId}`)
      .then(r => r.json());
  },

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  // ===== CARTEIRA / WALLET =====
  async walletBalance(userId) {
    return fetch(`${this.BASE_URL}/wallet/balance/${userId}`)
      .then(r => r.json());
  },

  async walletTransactions(userId) {
    return fetch(`${this.BASE_URL}/wallet/transactions/${userId}`)
      .then(r => r.json());
  },

  async createRecharge(userId, valor) {
    return fetch(`${this.BASE_URL}/wallet/recharge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, valor })
    }).then(r => r.json());
  },

  async confirmRecharge(rechargeId, paymentId) {
    return fetch(`${this.BASE_URL}/wallet/recharge/confirm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rechargeId, paymentId })
    }).then(r => r.json());
  },

  async savePixKey(userId, chavePix, tipoChave) {
    return fetch(`${this.BASE_URL}/wallet/pix-keys`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, chavePix, tipoChave })
    }).then(r => r.json());
  },

  async getPixKeys(userId) {
    return fetch(`${this.BASE_URL}/wallet/pix-keys/${userId}`)
      .then(r => r.json());
  },

  async requestWithdraw(userId, valor, chavePix, tipoChave) {
    return fetch(`${this.BASE_URL}/wallet/withdraw`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, valor, chavePix, tipoChave })
    }).then(r => r.json());
  },

  async buyWithWallet(userId, items, contact) {
    return fetch(`${this.BASE_URL}/orders/buy-with-wallet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, items, ...contact })
    }).then(r => r.json());
  },

  // ADMIN
  async getWithdrawals(adminToken) {
    return fetch(`${this.BASE_URL}/wallet/withdrawals`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    }).then(r => r.json());
  },

  async approveWithdraw(withdrawalId, adminToken, adminNotes) {
    return fetch(`${this.BASE_URL}/wallet/withdrawals/${withdrawalId}/approve`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ adminNotes })
    }).then(r => r.json());
  },

  async rejectWithdraw(withdrawalId, adminToken, motivo, adminNotes) {
    return fetch(`${this.BASE_URL}/wallet/withdrawals/${withdrawalId}/reject`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ motivo, adminNotes })
    }).then(r => r.json());
  },

  // ADMIN - WALLETS
  async getAdminWallets(adminToken) {
    return fetch(`${this.BASE_URL}/admin/wallets`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    }).then(r => r.json());
  },

  async updateAdminWallet(userId, novoSaldo, adminToken, motivo) {
    return fetch(`${this.BASE_URL}/admin/wallets/${userId}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({ novoSaldo, motivo })
    }).then(r => r.json());
  }
};

// =====================================================
// APLICAÇÃO PRINCIPAL
// =====================================================
const app = {
  // Estado
  state: {
    user: null,
    products: [],
    cart: [],
    currentPage: 'home',
    currentFilter: 'all',
<<<<<<< HEAD
=======
    searchTerm: '',
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    paymentData: null,
    checkPaymentInterval: null,
    currentPaymentFlow: null,
    pendingRecharge: null,
    adminToken: null,
    isAdmin: false,
    adminProducts: [],
    currentAdminTab: 'products'
  },

  // Inicialização
  async init() {
    console.log('🚀 Iniciando ALEC UNLOCK...');
    
    this.restoreUser();
    this.updateLoggedInBackground();
    await this.loadTheme();
    await this.loadProducts();
    this.setupEventListeners();
    this.restoreCart();
    this.updateUserBtn();
    this.goToPage('home');
    this.startProductPolling();
    
    // Limpar campo de pesquisa
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    
    console.log('✅ App inicializado');
  },

  // ========== NAVEGAÇÃO ==========
  goToPage(page) {
    // Atualizar estado
    this.state.currentPage = page;

    // Esconder todas as páginas
    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
    });

    // Mostrar página selecionada
    const pageEl = document.getElementById(`${page}Page`);
    if (pageEl) {
      pageEl.classList.add('active');
      
      // Renderizar conteúdo específico
      if (page === 'home') {
        this.renderFeatured();
      } else if (page === 'products') {
        this.renderProducts();
      } else if (page === 'cart') {
        this.renderCart();
      } else if (page === 'wallet') {
        this.loadWalletPage();
<<<<<<< HEAD
      }
    }

    // Scroll para o topo
    window.scrollTo(0, 0);
    this.updateHeaderState();
  },

  updateHeaderState() {
    // Não é necessário com o novo layout Shopee
=======
      } else if (page === 'orders') {
        this.loadOrdersPage();
      }
    }
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  },

  // ========== MENU MOBILE ==========
  setupMenu() {
    // Não é necessário com o novo layout
  },

  closeMenu() {
    // Não é necessário com o novo layout
  },

  // ========== PRODUTOS ==========
  async loadProducts() {
    try {
      const result = await API.getProducts();
      if (result.success) {
        this.state.products = result.data;
        this.renderProducts();
      }
    } catch (err) {
      console.error('❌ Erro ao carregar produtos:', err);
      this.showToast('Erro ao carregar produtos', 'error');
    }
  },

  getProductImage(product) {
    if (product.imagens) {
      try {
        const imagens = typeof product.imagens === 'string'
          ? JSON.parse(product.imagens)
          : product.imagens;

        if (imagens && typeof imagens === 'object') {
          return imagens.capa || imagens.img1 || imagens.imagem1 || imagens.img1 || imagens.img2 || imagens.img1;
        }
      } catch (err) {
        console.warn('Imagem JSON inválida:', err);
      }
    }

    if (product.imagem) {
      return product.imagem;
    }

    const rawId = Number(product.id) || 1;
    const imageIndex = rawId >= 1 && rawId <= 4 ? rawId : ((rawId - 1) % 4) + 1;
    return `assets/produto${imageIndex}.png`;
  },

  renderFeatured() {
    const featured = this.state.products.slice(0, 4);

    const grid = document.getElementById('featuredGrid');
<<<<<<< HEAD
    grid.innerHTML = featured.map(p => this.createProductCard(p)).join('');
=======
    grid.innerHTML = featured.length > 0
      ? featured.map(p => this.createProductCard(p)).join('')
      : '<p style="text-align:center; grid-column:1/-1; width:100%;">Nenhum produto disponível no momento.</p>';
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  },

  renderProducts() {
    let products = this.state.products;

    // Filtrar por categoria
    if (this.state.currentFilter !== 'all') {
      products = products.filter(p => p.categoria === this.state.currentFilter);
    }

<<<<<<< HEAD
=======
    // Filtrar por termo de busca
    if (this.state.searchTerm) {
      products = products.filter(p => 
        p.nome.toLowerCase().includes(this.state.searchTerm) ||
        p.descricao?.toLowerCase().includes(this.state.searchTerm) ||
        p.categoria?.toLowerCase().includes(this.state.searchTerm)
      );
    }

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.length > 0
      ? products.map(p => this.createProductCard(p)).join('')
      : '<p style="grid-column: 1/-1; text-align: center;">Nenhum produto encontrado</p>';

    // Atualizar filtros
    document.querySelectorAll('.filter__btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === this.state.currentFilter);
    });
  },

  createProductCard(product) {
    const imagePath = this.getProductImage(product);
    const discount = Math.floor(Math.random() * 25) + 5; // 5-30% de desconto
    const discountBadge = discount > 0 ? `<span class="product__badge">-${discount}%</span>` : '';
    
    return `
      <div class="product__card">
        ${discountBadge}
        <div class="product__image">
          <img src="${imagePath}" alt="${product.nome}" onerror="this.src='assets/produto1.png'">
        </div>
        <div class="product__content">
          <h4 class="product__name">${product.nome}</h4>
          <div class="product__price">R$ ${parseFloat(product.preco).toFixed(2)}</div>
          <div class="product__actions">
<<<<<<< HEAD
            <button class="btn btn--secondary btn--small" onclick="app.addToCart(${product.id})" style="flex: 1;" title="Adicionar ao carrinho">
              <i class="fas fa-shopping-cart"></i> Carrinho
            </button>
            <button class="btn btn--primary btn--small" onclick="app.viewProductDetails(${product.id})" style="flex: 1;" title="Ver detalhes e imagens">
              <i class="fas fa-eye"></i> Ver
=======
            <button class="btn btn--secondary btn--small" onclick="app.addToCart(${product.id})" title="Adicionar ao carrinho">
              <i class="fas fa-shopping-cart"></i> Carrinho
            </button>
            <button class="btn btn--primary btn--small" onclick="app.viewProductDetails(${product.id})" title="Comprar agora">
              <i class="fas fa-credit-card"></i> Comprar
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
            </button>
          </div>
        </div>
      </div>
    `;
  },

  startProductPolling() {
    setInterval(() => {
      console.log('🔁 Atualizando produtos via polling...');
      this.loadProducts();
    }, 15000);
  },

  getAuthHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    if (this.state.adminToken) {
      headers.Authorization = `Bearer ${this.state.adminToken}`;
    }
    return headers;
  },

  async loadTheme() {
    try {
      const response = await fetch(`${API.BASE_URL}/theme`);
      const result = await response.json();
      if (result.success && result.data) {
        this.applyTheme(result.data);
        this.applyBanner(result.data.banner);
      }
    } catch (err) {
      console.error('Erro ao carregar tema:', err);
    }
  },

  async adminLogin(password) {
    try {
      const response = await fetch(`${API.BASE_URL}/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const result = await response.json();

      if (!result.success) {
        this.showToast(result.message || 'Senha inválida', 'danger');
        return;
      }

      this.state.adminToken = result.token;
      this.state.isAdmin = true;
      this.closeModal('adminLoginModal');
      this.openModal('adminModal');
      await this.loadAdminProducts();
      await this.loadAdminTheme();
      this.showToast('Acesso administrativo liberado');
    } catch (err) {
      console.error('Erro admin login:', err);
      this.showToast('Erro ao acessar o painel administrativo', 'danger');
    }
  },

  async loadAdminProducts() {
    try {
      const response = await fetch(`${API.BASE_URL}/admin/products`, {
        headers: this.getAuthHeaders()
      });
      const result = await response.json();
      if (result.success) {
        this.state.adminProducts = result.data;
        this.renderAdminProducts();
      } else {
        this.showToast(result.message || 'Não foi possível carregar produtos admin', 'danger');
      }
    } catch (err) {
      console.error('Erro ao carregar produtos admin:', err);
      this.showToast('Erro ao carregar produtos admin', 'danger');
    }
  },

  renderAdminProducts() {
    const list = document.getElementById('adminProductList');
    if (!list) return;

    if (!this.state.adminProducts.length) {
      list.innerHTML = '<p>Nenhum produto cadastrado ainda.</p>';
      return;
    }

    list.innerHTML = this.state.adminProducts.map(product => {
      const stockLabel = product.em_estoque ? 'Em estoque' : 'Sem estoque';
      const stockClass = product.em_estoque ? 'admin-stock in-stock' : 'admin-stock out-stock';
      const imageUrl = this.getProductImage(product);
      return `
        <div class="admin-product-card">
          <div class="admin-product-card__info">
            <img src="${imageUrl}" alt="${product.nome}" onerror="this.src='assets/produto1.png'">
            <div>
              <strong>${product.nome}</strong>
              <span>${product.categoria}</span>
              <span class="${stockClass}">${stockLabel}</span>
            </div>
          </div>
          <div class="admin-product-card__actions">
            <button class="btn btn--secondary btn--small" onclick="app.editAdminProduct(${product.id})">Editar</button>
            <button class="btn btn--secondary btn--small" onclick="app.deleteAdminProduct(${product.id})">Excluir</button>
            <button class="btn btn--secondary btn--small" onclick="app.toggleProductStock(${product.id}, ${product.em_estoque ? 0 : 1})">
              ${product.em_estoque ? 'Marcar sem estoque' : 'Colocar em estoque'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  populateAdminProductForm(product) {
    document.getElementById('adminProductId').value = product.id;
    document.getElementById('adminProductName').value = product.nome || '';
    document.getElementById('adminProductCategory').value = product.categoria || '';
    document.getElementById('adminProductPrice').value = parseFloat(product.preco || 0).toFixed(2);
    document.getElementById('adminProductDescription').value = product.descricao || '';
    const imagens = typeof product.imagens === 'string' ? JSON.parse(product.imagens || '{}') : (product.imagens || {});
    document.getElementById('adminProductCover').value = imagens.capa || product.imagem || '';
    document.getElementById('adminProductImage1').value = imagens.img1 || '';
    document.getElementById('adminProductImage2').value = imagens.img2 || '';
    document.getElementById('adminProductInStock').checked = !!product.em_estoque;
    document.getElementById('adminProductPopular').checked = !!product.popular;
    document.getElementById('adminProductNew').checked = !!product.novo;
    this.switchAdminTab('products');
  },

  resetAdminProductForm() {
    document.getElementById('adminProductId').value = '';
    document.getElementById('adminProductName').value = '';
    document.getElementById('adminProductCategory').value = '';
    document.getElementById('adminProductPrice').value = '';
    document.getElementById('adminProductDescription').value = '';
    document.getElementById('adminProductCover').value = '';
    document.getElementById('adminProductImage1').value = '';
    document.getElementById('adminProductImage2').value = '';
    document.getElementById('adminProductInStock').checked = true;
    document.getElementById('adminProductPopular').checked = false;
    document.getElementById('adminProductNew').checked = false;
  },

  async submitAdminProduct(e) {
    e.preventDefault();
    const id = document.getElementById('adminProductId').value;
    const payload = {
      nome: document.getElementById('adminProductName').value.trim(),
      categoria: document.getElementById('adminProductCategory').value.trim(),
      preco: parseFloat(document.getElementById('adminProductPrice').value),
      descricao: document.getElementById('adminProductDescription').value.trim(),
      imagens: {
        capa: document.getElementById('adminProductCover').value.trim(),
        img1: document.getElementById('adminProductImage1').value.trim(),
        img2: document.getElementById('adminProductImage2').value.trim()
      },
      em_estoque: document.getElementById('adminProductInStock').checked ? 1 : 0,
      popular: document.getElementById('adminProductPopular').checked ? 1 : 0,
      novo: document.getElementById('adminProductNew').checked ? 1 : 0,
      icone: '📦'
    };

    try {
      const method = id ? 'PUT' : 'POST';
      const url = id ? `${API.BASE_URL}/admin/products/${id}` : `${API.BASE_URL}/admin/products`;
      const response = await fetch(url, {
        method,
        headers: this.getAuthHeaders(),
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!result.success) {
        this.showToast(result.message || 'Erro ao salvar produto', 'danger');
        return;
      }
      this.resetAdminProductForm();
      await this.loadAdminProducts();
      this.showToast(result.message || 'Produto salvo com sucesso');
    } catch (err) {
      console.error('Erro ao salvar produto admin:', err);
      this.showToast('Erro ao salvar produto admin', 'danger');
    }
  },

  async editAdminProduct(productId) {
    const product = this.state.adminProducts.find(p => p.id === productId);
    if (!product) return;
    this.populateAdminProductForm(product);
  },

  async deleteAdminProduct(productId) {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;
    try {
      const response = await fetch(`${API.BASE_URL}/admin/products/${productId}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders()
      });
      const result = await response.json();
      if (!result.success) {
        this.showToast(result.message || 'Erro ao excluir produto', 'danger');
        return;
      }
      await this.loadAdminProducts();
      this.showToast('Produto excluído com sucesso');
    } catch (err) {
      console.error('Erro ao excluir produto admin:', err);
      this.showToast('Erro ao excluir produto admin', 'danger');
    }
  },

  async toggleProductStock(productId, stockValue) {
    const product = this.state.adminProducts.find(p => p.id === productId);
    if (!product) return;
    const payload = {
      nome: product.nome,
      categoria: product.categoria,
      preco: product.preco,
      descricao: product.descricao,
      imagens: product.imagens,
      em_estoque: stockValue,
      popular: product.popular,
      novo: product.novo,
      icone: product.icone
    };

    try {
      const response = await fetch(`${API.BASE_URL}/admin/products/${productId}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!result.success) {
        this.showToast(result.message || 'Erro ao alterar estoque', 'danger');
        return;
      }
      await this.loadAdminProducts();
      this.showToast('Status de estoque atualizado');
    } catch (err) {
      console.error('Erro ao alterar estoque:', err);
      this.showToast('Erro ao alterar estoque', 'danger');
    }
  },

  async loadAdminTheme() {
    try {
      const response = await fetch(`${API.BASE_URL}/admin/theme`, {
        headers: this.getAuthHeaders()
      });
      const result = await response.json();
      if (result.success && result.data) {
        const theme = result.data;
        this.applyTheme(theme);
        this.applyBanner(theme.banner);
<<<<<<< HEAD
        document.getElementById('adminThemePrimary').value = theme.primary || '#00ff00';
        document.getElementById('adminThemeSecondary').value = theme.accent || '#0ea5e9';
        document.getElementById('adminThemeBackground').value = theme.background || '#000000';
=======
        document.getElementById('adminThemePrimary').value = theme.primary || '#2563eb';
        document.getElementById('adminThemeSecondary').value = theme.accent || '#3b82f6';
        document.getElementById('adminThemeBackground').value = theme.background || '#e8f4ff';
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
        document.getElementById('adminThemeButtonText').value = theme.buttonText || '#ffffff';
        document.getElementById('adminBannerImage').value = theme.banner || '';
      }
    } catch (err) {
      console.error('Erro ao carregar tema admin:', err);
    }
  },

  applyTheme(theme) {
    if (!theme) return;
<<<<<<< HEAD
    document.documentElement.style.setProperty('--primary', theme.primary || '#00ff00');
    document.documentElement.style.setProperty('--primary-dark', theme.primaryDark || '#c2410a');
    document.documentElement.style.setProperty('--accent', theme.accent || '#0ea5e9');
    document.documentElement.style.setProperty('--dark-bg', theme.background || '#000000');
    document.documentElement.style.setProperty('--button-text', theme.buttonText || '#ffffff');
=======
    document.documentElement.style.setProperty('--primary', theme.primary || '#2563eb'); // Azul padrão
    document.documentElement.style.setProperty('--primary-dark', theme.primaryDark || '#1d4ed8'); // Azul escuro
    document.documentElement.style.setProperty('--accent', theme.accent || '#3b82f6'); // Azul claro
    document.documentElement.style.setProperty('--dark-bg', theme.background || '#e8f4ff'); // Fundo azul claro
    document.documentElement.style.setProperty('--button-text', theme.buttonText || '#ffffff'); // Branco
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  },

  applyBanner(bannerUrl) {
    const heroBanner = document.getElementById('heroBanner');
    if (!heroBanner) return;
    
    if (bannerUrl && bannerUrl.trim()) {
      heroBanner.style.backgroundImage = `url('${bannerUrl}')`;
    } else {
      heroBanner.style.backgroundImage = 'none';
    }
  },

  async saveAdminTheme(e) {
    e.preventDefault();

    const theme = {
      primary: document.getElementById('adminThemePrimary').value,
      primaryDark: document.getElementById('adminThemePrimary').value,
      accent: document.getElementById('adminThemeSecondary').value,
      background: document.getElementById('adminThemeBackground').value,
      buttonText: document.getElementById('adminThemeButtonText').value
    };

    try {
      const response = await fetch(`${API.BASE_URL}/admin/theme`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(theme)
      });
      const result = await response.json();
      if (!result.success) {
        this.showToast(result.message || 'Erro ao salvar tema', 'danger');
        return;
      }
      this.applyTheme(theme);
      this.showToast('Tema atualizado com sucesso');
    } catch (err) {
      console.error('Erro ao salvar tema admin:', err);
      this.showToast('Erro ao salvar tema', 'danger');
    }
  },

  async saveAdminBanner(e) {
    e.preventDefault();

    const bannerUrl = document.getElementById('adminBannerImage').value.trim();

    // Validar se é uma URL válida ou blob
    if (bannerUrl && bannerUrl.startsWith('blob:')) {
      this.showToast('❌ Blob URLs não funcionam! Use um link HTTP/HTTPS direto (ex: https://...)', 'danger');
      return;
    }

    if (bannerUrl && !bannerUrl.match(/^https?:\/\//)) {
      this.showToast('❌ Use um link completo começando com http:// ou https://', 'danger');
      return;
    }

    try {
      const response = await fetch(`${API.BASE_URL}/admin/banner`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ banner: bannerUrl })
      });
      const result = await response.json();
      if (!result.success) {
        this.showToast(result.message || 'Erro ao salvar banner', 'danger');
        return;
      }
      this.applyBanner(bannerUrl);
      this.showToast('✅ Banner atualizado com sucesso! Recarregue a página para ver.');
    } catch (err) {
      console.error('Erro ao salvar banner admin:', err);
      this.showToast('Erro ao salvar banner', 'danger');
    }
  },

  switchAdminTab(tab) {
    this.state.currentAdminTab = tab;
    document.querySelectorAll('.admin-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.getElementById('adminProductsPanel').style.display = tab === 'products' ? 'block' : 'none';
    document.getElementById('adminThemePanel').style.display = tab === 'theme' ? 'block' : 'none';
    document.getElementById('adminWalletsPanel').style.display = tab === 'wallets' ? 'block' : 'none';
    
    if (tab === 'wallets') {
      this.loadAdminWallets();
    }
  },

  adminLogout() {
    this.state.isAdmin = false;
    this.state.adminToken = null;
    this.closeModal('adminModal');
    this.showToast('Sessão administrativa encerrada');
  },

  // ========== ADMIN WALLETS ==========
  async loadAdminWallets() {
    try {
      const response = await this.api.getAdminWallets(this.state.adminToken);
      
      if (!response.success && response.error) {
        this.showToast(`Erro: ${response.error}`, 'error');
        return;
      }

      const wallets = Array.isArray(response) ? response : response.wallets || [];
      this.state.adminWallets = wallets;
      this.renderAdminWalletsTable(wallets);
    } catch (error) {
      console.error('Erro ao carregar wallets:', error);
      this.showToast('Erro ao carregar wallets', 'error');
    }
  },

  renderAdminWalletsTable(wallets) {
    const tbody = document.getElementById('adminWalletsTableBody');
    
    if (!wallets || wallets.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center" style="padding: 20px;">Nenhum usuário encontrado</td></tr>';
      return;
    }

    tbody.innerHTML = wallets.map(wallet => `
      <tr>
        <td>${wallet.id}</td>
        <td>${wallet.nome}</td>
        <td>${wallet.email}</td>
        <td>${wallet.cpf || '-'}</td>
        <td class="table-accent">R$ ${parseFloat(wallet.saldo).toFixed(2)}</td>
        <td class="table-actions">
          <button class="btn btn--primary btn--xs" onclick="app.openEditWalletModal(${wallet.id}, '${wallet.nome}', ${wallet.saldo})">
            <i class="fas fa-edit"></i> Editar
          </button>
        </td>
      </tr>
    `).join('');

    // Adicionar busca em tempo real
    const searchInput = document.getElementById('adminWalletsSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.filterAdminWalletsTable(e.target.value));
    }
  },

  filterAdminWalletsTable(searchTerm) {
    const tbody = document.getElementById('adminWalletsTableBody');
    const rows = tbody.querySelectorAll('tr');
    const term = searchTerm.toLowerCase();

    rows.forEach(row => {
      if (row.innerHTML.includes('Nenhum usuário')) return;
      
      const cells = row.querySelectorAll('td');
      const nome = cells[1]?.textContent || '';
      const email = cells[2]?.textContent || '';
      
      const matches = nome.toLowerCase().includes(term) || email.toLowerCase().includes(term);
      row.style.display = matches ? '' : 'none';
    });
  },

  openEditWalletModal(userId, userName, currentBalance) {
    document.getElementById('editWalletUserId').value = userId;
    document.getElementById('editWalletUserInfo').textContent = userName;
    document.getElementById('editWalletCurrentBalance').textContent = `R$ ${parseFloat(currentBalance).toFixed(2)}`;
    document.getElementById('editWalletNewBalance').value = currentBalance;
    document.getElementById('editWalletMotivo').value = '';
    
    document.getElementById('adminEditWalletModal').style.display = 'flex';
    document.getElementById('editWalletNewBalance').focus();
  },

  async submitEditWalletForm(e) {
    e.preventDefault();
    
    const userId = document.getElementById('editWalletUserId').value;
    const novoSaldo = parseFloat(document.getElementById('editWalletNewBalance').value);
    const motivo = document.getElementById('editWalletMotivo').value;

    if (!motivo.trim()) {
      this.showToast('Informe o motivo da alteração', 'error');
      return;
    }

    try {
      const response = await this.api.updateAdminWallet(userId, novoSaldo, this.state.adminToken, motivo);
      
      if (response.success) {
        this.showToast(`Saldo atualizado com sucesso! Diferença: R$ ${Math.abs(response.diferenca).toFixed(2)}`);
        this.closeModal('adminEditWalletModal');
        this.loadAdminWallets();
      } else {
        this.showToast(`Erro: ${response.error || 'Falha ao atualizar saldo'}`, 'error');
      }
    } catch (error) {
      console.error('Erro ao atualizar saldo:', error);
      this.showToast('Erro ao atualizar saldo', 'error');
    }
  },

  // ========== CARRINHO ==========
  addToCart(productId) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) return;

    const existing = this.state.cart.find(c => c.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.state.cart.push({
        id: productId,
        nome: product.nome,
        preco: product.preco,
        icone: product.icone,
        quantity: 1
      });
    }

    this.saveCart();
    this.updateCartBadge();
    this.showToast('✅ Adicionado ao carrinho');
  },

  removeFromCart(productId) {
    this.state.cart = this.state.cart.filter(c => c.id !== productId);
    this.saveCart();
    this.updateCartBadge();
    this.renderCart();
  },

  updateCartQty(productId, quantity) {
    const item = this.state.cart.find(c => c.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
      this.renderCart();
    }
  },

  renderCart() {
    const empty = document.getElementById('cartEmpty');
    const content = document.getElementById('cartContent');
    const items = document.getElementById('cartItems');

    if (this.state.cart.length === 0) {
      empty.style.display = 'flex';
      content.style.display = 'none';
      return;
    }

    empty.style.display = 'none';
    content.style.display = 'block';

    items.innerHTML = this.state.cart.map(item => `
      <div class="cart__item">
        <div class="cart__item-icon">${item.icone || '📦'}</div>
        <div class="cart__item-info">
          <div class="cart__item-name">${item.nome}</div>
          <div class="cart__item-price">R$ ${parseFloat(item.preco).toFixed(2)}</div>
        </div>
        <div class="cart__item-qty">
          <button class="qty__btn" onclick="app.updateCartQty(${item.id}, ${item.quantity - 1})">
            <i class="fas fa-minus"></i>
          </button>
          <input type="number" class="qty__input" value="${item.quantity}" readonly>
          <button class="qty__btn" onclick="app.updateCartQty(${item.id}, ${item.quantity + 1})">
            <i class="fas fa-plus"></i>
          </button>
        </div>
        <button class="cart__item-remove" onclick="app.removeFromCart(${item.id})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');

    this.updateCartTotals();
  },

  updateCartTotals() {
    const subtotal = this.state.cart.reduce((sum, item) => {
      return sum + (parseFloat(item.preco) * item.quantity);
    }, 0);

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `R$ ${subtotal.toFixed(2)}`;

    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.disabled = this.state.cart.length === 0;
  },

  updateCartBadge() {
    const total = this.state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartBadge');
    const sidebarBadge = document.getElementById('sidebarCartBadge');
    const displayValue = total > 0 ? total : '0';

    if (badge) badge.textContent = displayValue;
    if (sidebarBadge) sidebarBadge.textContent = displayValue;
  },

  saveCart() {
    localStorage.setItem('alec_cart', JSON.stringify(this.state.cart));
  },

  restoreCart() {
    const saved = localStorage.getItem('alec_cart');
    if (saved) {
      try {
        this.state.cart = JSON.parse(saved);
        this.updateCartBadge();
      } catch (err) {
        console.error('Erro ao restaurar carrinho:', err);
      }
    }
  },

  quickBuy(productId) {
    this.addToCart(productId);
    this.goToPage('cart');
  },

  getProductAllImages(product) {
    const images = [];
    
    if (product.imagens) {
      try {
        const imagens = typeof product.imagens === 'string'
          ? JSON.parse(product.imagens)
          : product.imagens;

        if (imagens) {
          if (imagens.capa) images.push(imagens.capa);
          if (imagens.img1) images.push(imagens.img1);
          if (imagens.img2) images.push(imagens.img2);
        }
      } catch (err) {
        console.warn('Imagem JSON inválida:', err);
      }
    }

    if (product.imagem && !images.includes(product.imagem)) {
      images.push(product.imagem);
    }

    if (images.length === 0) {
      const rawId = Number(product.id) || 1;
      const imageIndex = rawId >= 1 && rawId <= 4 ? rawId : ((rawId - 1) % 4) + 1;
      images.push(`assets/produto${imageIndex}.png`);
    }

    return images;
  },

  viewProductDetails(productId) {
    const product = this.state.products.find(p => p.id === productId);
    if (!product) {
      this.showToast('Produto não encontrado', 'error');
      return;
    }

    // Atualizar título e informações
    document.getElementById('productDetailsTitle').textContent = product.nome;
    document.getElementById('productDetailsName').textContent = product.nome;
    document.getElementById('productDetailsPrice').textContent = `R$ ${parseFloat(product.preco).toFixed(2)}`;
    document.getElementById('productDetailsDesc').textContent = product.descricao || 'Sem descrição';

    // Obter todas as imagens
    const allImages = this.getProductAllImages(product);
    
    // Mostrar imagem principal (primeira)
    const mainImg = document.getElementById('productDetailsMainImage');
    mainImg.src = allImages[0];
    mainImg.onerror = function() { this.src = 'assets/produto1.png'; };

    // Criar thumbnails
    const thumbnailsContainer = document.getElementById('productDetailsThumbnails');
    thumbnailsContainer.innerHTML = allImages.map((img, index) => `
      <div class="gallery__thumbnail ${index === 0 ? 'active' : ''}" onclick="app.selectProductImage(${index})">
        <img src="${img}" alt="Imagem ${index + 1}" onerror="this.src='assets/produto1.png'">
      </div>
    `).join('');

    // Guardar imagens na state para uso nos event listeners
    this.state.currentProductImages = allImages;
    this.state.currentProductId = productId;

    // Abrir modal
    this.openModal('productDetailsModal');
  },

  selectProductImage(index) {
    if (!this.state.currentProductImages || index < 0 || index >= this.state.currentProductImages.length) {
      return;
    }

    const allThumbnails = document.querySelectorAll('.gallery__thumbnail');
    allThumbnails.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });

    const mainImg = document.getElementById('productDetailsMainImage');
    mainImg.src = this.state.currentProductImages[index];
    mainImg.onerror = function() { this.src = 'assets/produto1.png'; };
  },

  detailsAddToCart() {
    if (this.state.currentProductId) {
      this.addToCart(this.state.currentProductId);
      this.closeModal('productDetailsModal');
    }
  },

  detailsBuy() {
    if (this.state.currentProductId) {
      this.addToCart(this.state.currentProductId);
      this.closeModal('productDetailsModal');
      this.startCheckout();
    }
  },

  // ========== AUTENTICAÇÃO ==========
  restoreUser() {
    const saved = localStorage.getItem('alec_user');
    if (saved) {
      try {
        this.state.user = JSON.parse(saved);
      } catch (err) {
        console.error('Erro ao restaurar usuário:', err);
      }
    }
  },

  async login(identifier, senha) {
    try {
      const result = await API.login(identifier, senha);
      
      if (!result.success) {
        this.showToast(result.message || 'Erro ao fazer login', 'error');
        return;
      }

      this.state.user = result.user;
      localStorage.setItem('alec_user', JSON.stringify(result.user));
      this.closeModal('loginModal');
      this.updateUserBtn();
      this.updateLoggedInBackground();
<<<<<<< HEAD
=======
      await this.loadHeaderBalance();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      this.showToast('✅ Login realizado com sucesso');
      
    } catch (err) {
      console.error('❌ Erro no login:', err);
      this.showToast('Erro ao fazer login', 'error');
    }
  },

  async register(data) {
    try {
      const result = await API.register(data);
      
      if (!result.success) {
        this.showToast(result.message || 'Erro ao registrar', 'error');
        return;
      }

      this.showToast('✅ Conta criada com sucesso! Faça login agora.');
      this.closeModal('registerModal');
      this.openModal('loginModal');
      
    } catch (err) {
      console.error('❌ Erro no cadastro:', err);
      this.showToast('Erro ao registrar', 'error');
    }
  },

  logout() {
    this.state.user = null;
    localStorage.removeItem('alec_user');
    this.closeModal('profileModal');
    this.updateUserBtn();
    this.updateLoggedInBackground();
    this.goToPage('home');
    this.showToast('Você foi desconectado');
  },

  updateUserBtn() {
    const userBtn = document.getElementById('userBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const sidebarUserInfo = document.getElementById('sidebarUserInfo');
    const sidebarAuthButtons = document.getElementById('sidebarAuthButtons');
<<<<<<< HEAD
=======
    const headerBalance = document.getElementById('headerBalance');
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac

    if (!userBtn) return;

    if (this.state.user) {
      userBtn.innerHTML = `
        <i class="fas fa-user-check"></i>
      `;
      userBtn.onclick = () => this.showProfile();

      if (logoutBtn) {
        logoutBtn.style.display = 'inline-flex';
      }

      // Update sidebar user info
      if (sidebarUserInfo && sidebarAuthButtons) {
        sidebarUserInfo.innerHTML = `
          <div class="sidebar__user-avatar">
            <i class="fas fa-user-circle"></i>
          </div>
          <div class="sidebar__user-details">
            <div class="sidebar__user-name">${this.state.user.nome || 'Usuário'}</div>
            <div class="sidebar__user-email">${this.state.user.email || ''}</div>
          </div>
        `;
        sidebarUserInfo.style.display = 'flex';
        sidebarAuthButtons.style.display = 'none';
      }
<<<<<<< HEAD
=======

      // Show header balance
      if (headerBalance) {
        headerBalance.style.display = 'flex';
        this.loadHeaderBalance();
      }
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    } else {
      userBtn.innerHTML = `
        <i class="fas fa-user"></i>
      `;
      userBtn.onclick = () => this.openModal('loginModal');

      if (logoutBtn) {
        logoutBtn.style.display = 'none';
      }

      // Show auth buttons in sidebar
      if (sidebarUserInfo && sidebarAuthButtons) {
        sidebarUserInfo.style.display = 'none';
        sidebarAuthButtons.style.display = 'flex';
      }
<<<<<<< HEAD
    }

    this.updateHeaderState();
=======

      // Hide header balance
      if (headerBalance) {
        headerBalance.style.display = 'none';
      }
    }
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  },

  updateLoggedInBackground() {
    const body = document.body;
    if (this.state.user) {
      body.classList.add('logged-in');
    } else {
      body.classList.remove('logged-in');
    }
  },

  closeMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    if (mobileMenu) mobileMenu.classList.remove('active');
  },

  showProfile() {
    if (!this.state.user) {
      this.openModal('loginModal');
      return;
    }

    const info = document.getElementById('profileInfo');
    info.innerHTML = `
      <div class="profile__item">
        <span class="profile__label">Nome</span>
        <span class="profile__value">${this.state.user.nome}</span>
      </div>
      <div class="profile__item">
        <span class="profile__label">Email</span>
        <span class="profile__value">${this.state.user.email}</span>
      </div>
      ${this.state.user.cpf ? `
        <div class="profile__item">
          <span class="profile__label">CPF</span>
          <span class="profile__value">${this.state.user.cpf}</span>
        </div>
      ` : ''}
      ${this.state.user.telefone ? `
        <div class="profile__item">
          <span class="profile__label">Telefone</span>
          <span class="profile__value">${this.state.user.telefone}</span>
        </div>
      ` : ''}
    `;

    this.openModal('profileModal');
  },

  // ========== CHECKOUT/PAGAMENTO ==========
  async startCheckout() {
    if (!this.state.user) {
      this.showToast('Faça login para continuar');
      this.openModal('loginModal');
      return;
    }

    if (this.state.cart.length === 0) {
      this.showToast('Carrinho vazio', 'error');
      return;
    }

    // Carregar saldo da carteira antes de finalizar o pedido
    await this.loadWalletBalance();
    document.getElementById('checkoutWalletBalance').textContent = `Saldo da carteira: R$ ${parseFloat(this.state.walletBalance || 0).toFixed(2)}`;

    // Preencher formulário com dados do usuário
    document.getElementById('checkoutName').value = this.state.user.nome || '';
    document.getElementById('checkoutEmail').value = this.state.user.email || '';
    document.getElementById('checkoutPhone').value = this.state.user.telefone || '';
    document.getElementById('checkoutEndereco').value = this.state.user.endereco || '';
    document.getElementById('checkoutNumero').value = this.state.user.numero || '';
    document.getElementById('checkoutComplemento').value = this.state.user.complemento || '';
    document.getElementById('checkoutBairro').value = this.state.user.bairro || '';
    document.getElementById('checkoutCidade').value = this.state.user.cidade || '';
    document.getElementById('checkoutEstado').value = this.state.user.estado || '';
    document.getElementById('checkoutCEP').value = this.state.user.cep || '';

    // Mostrar resumo
    const items = document.getElementById('checkoutItems');
    let total = 0;
    
    items.innerHTML = this.state.cart.map(item => {
      const subtotal = parseFloat(item.preco) * item.quantity;
      total += subtotal;
      return `
        <div class="order-item">
          <span class="order-item-name">${item.nome}</span>
          <span class="order-item-qty">x${item.quantity}</span>
          <span class="order-item-price">R$ ${subtotal.toFixed(2)}</span>
        </div>
      `;
    }).join('');

    document.getElementById('checkoutTotal').textContent = `R$ ${total.toFixed(2)}`;

    this.openModal('checkoutModal');
  },

  async processCheckout(e) {
    e.preventDefault();

    const name = document.getElementById('checkoutName').value;
    const email = document.getElementById('checkoutEmail').value;
    const phone = document.getElementById('checkoutPhone').value;
    const endereco = document.getElementById('checkoutEndereco').value;
    const numero = document.getElementById('checkoutNumero').value;
    const complemento = document.getElementById('checkoutComplemento').value;
    const bairro = document.getElementById('checkoutBairro').value;
    const cidade = document.getElementById('checkoutCidade').value;
    const estado = document.getElementById('checkoutEstado').value;
    const cep = document.getElementById('checkoutCEP').value;

    if (!name || !email || !phone) {
      this.showToast('Preencha todos os campos obrigatórios', 'error');
      return;
    }

    const items = this.state.cart.map(item => ({
      name: item.nome,
      quantity: item.quantity,
      price: parseFloat(item.preco)
    }));

    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    await this.loadWalletBalance();

    if ((this.state.walletBalance || 0) < total) {
      this.showToast('Saldo insuficiente na carteira. Recarregue antes de finalizar a compra.', 'error');
      this.goToPage('wallet');
      this.goToWalletTab('recharge');
      return;
    }

    const contact = {
      name,
      email,
      phone,
      endereco,
      numero,
      complemento,
      bairro,
      cidade,
      estado,
      cep
    };

    try {
      const result = await API.buyWithWallet(this.state.user.id, items, contact);
      if (!result.success) {
        this.showToast(result.message || 'Erro ao processar pagamento com saldo', 'error');
        return;
      }

      this.state.cart = [];
      this.saveCart();
      this.updateCartBadge();
      this.showToast('✅ Compra concluída com sucesso! O valor foi debitado da carteira.');
      this.closeModal('checkoutModal');
      await this.loadWalletBalance();
<<<<<<< HEAD
=======
      await this.loadHeaderBalance();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      await this.loadWalletTransactions();
      this.goToPage('home');
    } catch (err) {
      console.error('❌ Erro ao processar checkout:', err);
      this.showToast('Erro ao processar pagamento com saldo', 'error');
    }
  },

  showPayment(data, flow = 'order', meta = {}) {
    this.closeModal('checkoutModal');

    // Mostrar QR Code
    const qrImg = document.getElementById('qrCodeImg');
    if (data.qr_code_base64) {
      qrImg.src = `data:image/png;base64,${data.qr_code_base64}`;
    }

    // Mostrar código PIX
    document.getElementById('pixCode').value = data.pix_code || data.qr_code || '';

    this.state.currentPaymentFlow = flow;
    this.state.pendingRecharge = meta.rechargeId ? {
      rechargeId: meta.rechargeId,
      paymentId: data.payment_id
    } : null;

<<<<<<< HEAD
=======
    const statusEl = document.getElementById('paymentStatus');
    if (statusEl) {
      statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Aguardando pagamento...</span>';
    }

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    this.openModal('paymentModal');

    // Iniciar verificação de pagamento
    this.startPaymentCheck(data.payment_id);
  },

  startPaymentCheck(paymentId) {
    if (this.state.checkPaymentInterval) {
      clearInterval(this.state.checkPaymentInterval);
    }

    let attempts = 0;
    const maxAttempts = 60; // 5 minutos

    this.state.checkPaymentInterval = setInterval(async () => {
      attempts++;

      if (attempts > maxAttempts) {
        clearInterval(this.state.checkPaymentInterval);
        this.showToast('Tempo limite para pagamento expirado', 'error');
        this.closeModal('paymentModal');
        return;
      }

      try {
        const result = await API.checkPayment(paymentId);
<<<<<<< HEAD
        
        if (result.success && result.status === 'approved') {
          clearInterval(this.state.checkPaymentInterval);

          if (this.state.currentPaymentFlow === 'walletRecharge') {
            await this.handleWalletRechargeApproved(paymentId);
            this.state.currentPaymentFlow = null;
            this.state.pendingRecharge = null;
            return;
          }

          this.showToast('✅ Pagamento aprovado! Obrigado pela compra.');
          this.state.cart = [];
          this.saveCart();
          this.updateCartBadge();
          
          setTimeout(() => {
            this.closeModal('paymentModal');
            this.goToPage('home');
          }, 2000);
=======
        const statusEl = document.getElementById('paymentStatus');

        if (result.success) {
          if (result.status === 'approved') {
            clearInterval(this.state.checkPaymentInterval);
            if (statusEl) {
              statusEl.innerHTML = '<i class="fas fa-check-circle"></i> <span>Pagamento aprovado!</span>';
            }

            const qrImg = document.getElementById('qrCodeImg');
            if (qrImg) {
              qrImg.src = '';
            }

            if (this.state.currentPaymentFlow === 'walletRecharge') {
              await this.handleWalletRechargeApproved(paymentId);
              this.state.currentPaymentFlow = null;
              this.state.pendingRecharge = null;
              return;
            }

            this.showToast('✅ Pagamento aprovado! Obrigado pela compra.');
            this.state.cart = [];
            this.saveCart();
            this.updateCartBadge();
            
            setTimeout(() => {
              this.closeModal('paymentModal');
              this.goToPage('home');
            }, 2000);
            return;
          }

          if (result.status === 'canceled') {
            clearInterval(this.state.checkPaymentInterval);
            if (statusEl) {
              statusEl.innerHTML = '<i class="fas fa-times-circle"></i> <span>Pagamento expirado ou cancelado.</span>';
            }
            const qrImg = document.getElementById('qrCodeImg');
            if (qrImg) {
              qrImg.src = '';
            }
            this.showToast('⚠️ Pagamento expirado ou cancelado.', 'error');
            setTimeout(() => {
              this.closeModal('paymentModal');
            }, 2500);
            return;
          }

          if (statusEl) {
            statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Aguardando pagamento...</span>';
          }
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
        }
      } catch (err) {
        console.error('Erro ao verificar pagamento:', err);
      }
<<<<<<< HEAD
    }, 5000); // Verificar a cada 5 segundos
=======
    }, 3000); // Verificar a cada 3 segundos
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  },

  async handleWalletRechargeApproved(paymentId) {
    const pending = this.state.pendingRecharge;
    if (!pending) {
      this.showToast('Recarga concluída, atualizando saldo...', 'success');
      this.closeModal('paymentModal');
      await this.loadWalletBalance();
<<<<<<< HEAD
=======
      await this.loadHeaderBalance();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      await this.loadWalletTransactions();
      return;
    }

    try {
      const result = await API.confirmRecharge(pending.rechargeId, paymentId);
      if (result.success) {
        this.showToast('✅ Recarga confirmada! Saldo atualizado na carteira');
        document.getElementById('rechargeAmount').value = '';
        await this.loadWalletBalance();
<<<<<<< HEAD
=======
        await this.loadHeaderBalance();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
        await this.loadWalletTransactions();
      } else {
        this.showToast(result.message || 'Erro ao confirmar recarga', 'error');
      }
    } catch (err) {
      console.error('Erro ao confirmar recarga:', err);
      this.showToast('Erro ao confirmar recarga', 'error');
    } finally {
      this.closeModal('paymentModal');
    }
  },

  copyPixCode() {
    const code = document.getElementById('pixCode').value;
    navigator.clipboard.writeText(code).then(() => {
      this.showToast('✅ Código PIX copiado!');
    }).catch(() => {
      this.showToast('Erro ao copiar código', 'error');
    });
  },

  // ========== MODALS ==========
  openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  },

  closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  // ========== NOTIFICAÇÕES ==========
  showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toastMessage');

    msg.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  },

  // ========== CARTEIRA / WALLET ==========
  goToWalletTab(tab) {
    document.querySelectorAll('.wallet__tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    document.querySelectorAll('.wallet__tab-content').forEach(content => {
      content.classList.toggle('active', content.dataset.tabContent === tab);
    });
  },

  scrollToWalletTab(tab) {
    this.goToPage('wallet');
    setTimeout(() => {
      this.goToWalletTab(tab);
    }, 100);
  },

  async loadWalletPage() {
    if (!this.state.user) {
      this.showToast('Faça login para acessar sua carteira', 'error');
      this.openModal('loginModal');
      return;
    }

    await this.loadWalletBalance();
    await this.loadWalletTransactions();
<<<<<<< HEAD
=======
    await this.loadPaymentHistory();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    await this.loadPixKeys();
    this.setupWalletEventListeners();
  },

<<<<<<< HEAD
=======
  async loadOrdersPage() {
    if (!this.state.user) {
      this.showToast('Faça login para ver seus pedidos', 'error');
      this.openModal('loginModal');
      return;
    }

    const ordersEmpty = document.getElementById('ordersEmpty');
    const ordersList = document.getElementById('ordersList');

    try {
      const result = await API.getOrders(this.state.user.id);

      if (!result.success || !Array.isArray(result.data) || result.data.length === 0) {
        if (ordersEmpty) ordersEmpty.style.display = 'flex';
        if (ordersList) ordersList.style.display = 'none';
        return;
      }

      if (ordersEmpty) ordersEmpty.style.display = 'none';
      if (ordersList) {
        ordersList.style.display = 'block';
        ordersList.innerHTML = result.data.map(order => `
          <div class="order-card">
            <div class="order-card__header">
              <span class="order-card__status">${order.status || 'pendente'}</span>
              <span class="order-card__date">${new Date(order.created_at).toLocaleDateString('pt-BR')}</span>
            </div>
            <div class="order-card__body">
              <div><strong>Produtos:</strong> ${order.product_name}</div>
              <div><strong>Valor:</strong> R$ ${parseFloat(order.total_amount || order.total || 0).toFixed(2)}</div>
              <div><strong>ID Pagamento:</strong> ${order.payment_id || order.paymentId || 'N/A'}</div>
            </div>
          </div>
        `).join('');
      }
    } catch (err) {
      console.error('Erro ao carregar pedidos:', err);
      if (ordersEmpty) ordersEmpty.style.display = 'flex';
      if (ordersList) ordersList.style.display = 'none';
    }
  },

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  // ========== NOVAS FUNÇÕES DA CARTEIRA ========== 
  toggleBalanceVisibility() {
    const amountEl = document.getElementById('walletBalanceAmount');
    if (!amountEl) return;

    const isHidden = amountEl.style.filter === 'blur(8px)';
    if (isHidden) {
      amountEl.style.filter = 'none';
    } else {
      amountEl.style.filter = 'blur(8px)';
    }
  },

  setRechargeAmount(amount) {
    const input = document.getElementById('rechargeAmount');
    if (input) {
      input.value = amount;
    }
  },

  togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById('togglePassword');
    
    if (input && icon) {
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
      } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
      }
    }
  },

  async loadWalletBalance() {
    try {
      const result = await API.walletBalance(this.state.user.id);
      if (result.success) {
        const saldoEl = document.getElementById('walletBalanceAmount');
        if (saldoEl) {
          saldoEl.textContent = `R$ ${parseFloat(result.saldo).toFixed(2)}`;
        }
        this.state.walletBalance = result.saldo;
      }
    } catch (err) {
      console.error('Erro ao carregar saldo:', err);
    }
  },

<<<<<<< HEAD
=======
  async loadHeaderBalance() {
    try {
      const result = await API.walletBalance(this.state.user.id);
      if (result.success) {
        const headerBalanceText = document.getElementById('headerBalanceText');
        if (headerBalanceText) {
          headerBalanceText.textContent = `Saldo: R$ ${parseFloat(result.saldo).toFixed(2)}`;
        }
      }
    } catch (err) {
      console.error('Erro ao carregar saldo do header:', err);
    }
  },

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  async startRecharge() {
    if (!this.state.user) {
      this.showToast('Faça login para recarregar sua carteira', 'error');
      return;
    }

    const valor = parseFloat(document.getElementById('rechargeAmount').value);
    
    if (isNaN(valor) || valor <= 0) {
      this.showToast('Digite um valor válido', 'error');
      return;
    }

    try {
      const result = await API.createRecharge(this.state.user.id, valor);
      if (!result.success) {
        this.showToast(result.message || 'Erro ao criar recarga', 'error');
        return;
      }

      this.showToast(`✅ PIX gerado para recarga de R$ ${valor.toFixed(2)}. Use o QR Code ou copie o código.`);
      this.showPayment(result.data, 'walletRecharge', { rechargeId: result.data.rechargeId });
    } catch (err) {
      console.error('Erro ao iniciar recarga:', err);
      this.showToast('Erro ao iniciar recarga', 'error');
    }
  },

<<<<<<< HEAD
  setRechargeAmount(amount) {
    document.getElementById('rechargeAmount').value = amount.toString();
  },

=======
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  async savePixKey() {
    if (!this.state.user) {
      this.showToast('Faça login', 'error');
      return;
    }

    const tipoChave = document.getElementById('pixKeyType').value;
    const chavePix = document.getElementById('pixKeyValue').value.trim();

    if (!chavePix) {
      this.showToast('Digite sua chave PIX', 'error');
      return;
    }

    try {
      const result = await API.savePixKey(this.state.user.id, chavePix, tipoChave);
      if (!result.success) {
        this.showToast(result.message || 'Erro ao salvar chave', 'error');
        return;
      }

      this.showToast('✅ Chave PIX salva com sucesso!');
      document.getElementById('pixKeyValue').value = '';
      await this.loadPixKeys();
    } catch (err) {
      console.error('Erro ao salvar chave:', err);
      this.showToast('Erro ao salvar chave PIX', 'error');
    }
  },

  async loadPixKeys() {
    try {
      const result = await API.getPixKeys(this.state.user.id);
      if (!result.success) {
        console.error('Erro ao carregar chaves:', result.message);
        return;
      }

      const list = document.getElementById('pixKeysList');
      if (!list) return;

      if (result.data && result.data.length > 0) {
        list.innerHTML = result.data.map(key => `
          <div class="pix-key-card">
            <div class="pix-key__info">
              <h4>${this.formatPixKeyType(key.tipo_chave)}</h4>
              <p>${key.chave_pix}</p>
            </div>
            <div class="pix-key__actions">
              <button type="button" class="btn btn--danger btn--small" onclick="app.deletePixKey(${key.id})">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        `).join('');

        const select = document.getElementById('withdrawPixKey');
        if (select) {
          select.innerHTML = '<option value="">Selecione uma chave PIX...</option>' +
            result.data.map(key => 
              `<option value="${key.chave_pix}" data-tipo="${key.tipo_chave}">
                ${this.formatPixKeyType(key.tipo_chave)}: ${key.chave_pix}
              </option>`
            ).join('');
        }
      } else {
        list.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Nenhuma chave PIX cadastrada</p>';
      }
    } catch (err) {
      console.error('Erro ao carregar chaves PIX:', err);
    }
  },

  getPixKeyIcon(tipo) {
    const icons = {
      'cpf': '👤',
      'email': '📧',
      'telefone': '📞',
      'aleatoria': '🔑'
    };
    return icons[tipo] || '🔑';
  },

  formatPixKeyType(tipo) {
    const tipos = {
      'cpf': 'CPF',
      'email': 'Email',
      'telefone': 'Telefone',
      'aleatoria': 'Chave Aleatória'
    };
    return tipos[tipo] || tipo;
  },

  deletePixKey(keyId) {
    if (!confirm('Tem certeza que deseja remover esta chave PIX?')) return;
    this.showToast('Chave removida');
    this.loadPixKeys();
  },

  async requestWithdraw() {
    if (!this.state.user) {
      this.showToast('Faça login', 'error');
      return;
    }

    const valor = parseFloat(document.getElementById('withdrawAmount').value);
    const chavePix = document.getElementById('withdrawPixKey').value;
    const senha = document.getElementById('withdrawPassword').value;

    if (isNaN(valor) || valor <= 0) {
      this.showToast('Digite um valor válido', 'error');
      return;
    }

    if (!chavePix) {
      this.showToast('Selecione uma chave PIX', 'error');
      return;
    }

    if (!senha) {
      this.showToast('Digite sua senha', 'error');
      return;
    }

    if (valor > (this.state.walletBalance || 0)) {
      this.showToast('Saldo insuficiente', 'error');
      return;
    }

    try {
      const tipoChave = document.querySelector(`#withdrawPixKey option[value="${chavePix}"]`)?.dataset.tipo || 'aleatoria';
      
      const result = await API.requestWithdraw(this.state.user.id, valor, chavePix, tipoChave);
      if (!result.success) {
        this.showToast(result.message || 'Erro ao solicitar saque', 'error');
        return;
      }

      this.showToast('✅ Saque solicitado com sucesso! Aguarde aprovação.');
      document.getElementById('withdrawAmount').value = '';
      document.getElementById('withdrawPassword').value = '';
      await this.loadWalletBalance();
<<<<<<< HEAD
=======
      await this.loadHeaderBalance();
>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
      await this.loadWalletTransactions();
    } catch (err) {
      console.error('Erro ao solicitar saque:', err);
      this.showToast('Erro ao solicitar saque', 'error');
    }
  },

  async loadWalletTransactions() {
    try {
      const result = await API.walletTransactions(this.state.user.id);
      if (!result.success) {
        console.error('Erro ao carregar transações:', result.message);
        return;
      }

      const list = document.getElementById('walletHistoryList');
      if (!list) return;

      if (result.data && result.data.length > 0) {
        list.innerHTML = result.data.map(tx => this.createTransactionItem(tx)).join('');
      } else {
        list.innerHTML = `
          <div class="history__empty">
            <i class="fas fa-hourglass-end"></i>
            <p>Nenhuma transação ainda</p>
          </div>
        `;
      }
    } catch (err) {
      console.error('Erro ao carregar transações:', err);
    }
  },

<<<<<<< HEAD
=======
  async loadPaymentHistory() {
    try {
      const result = await API.getPaymentHistory(this.state.user.id);
      const list = document.getElementById('paymentHistoryList');
      if (!list) return;

      if (!result.success) {
        console.error('Erro ao carregar histórico de pagamentos:', result.message);
        list.innerHTML = `
          <div class="history__empty">
            <i class="fas fa-exclamation-circle"></i>
            <p>Não foi possível carregar o histórico de pagamentos</p>
          </div>
        `;
        return;
      }

      if (result.data && result.data.length > 0) {
        list.innerHTML = result.data.map(tx => this.createPaymentHistoryItem(tx)).join('');
      } else {
        list.innerHTML = `
          <div class="history__empty">
            <i class="fas fa-hourglass-end"></i>
            <p>Nenhum pagamento PIX encontrado</p>
          </div>
        `;
      }
    } catch (err) {
      console.error('Erro ao carregar histórico de pagamentos:', err);
    }
  },

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  createTransactionItem(tx) {
    const tipos = {
      'recarga': { icon: 'fa-plus-circle', label: 'Recarga de Saldo', class: 'recarga', sinal: '+' },
      'compra': { icon: 'fa-shopping-bag', label: 'Compra', class: 'compra', sinal: '-' },
      'saque': { icon: 'fa-arrow-down', label: 'Saque', class: 'saque', sinal: '-' },
      'reembolso': { icon: 'fa-redo', label: 'Reembolso', class: 'recarga', sinal: '+' }
    };

    const tipo = tipos[tx.tipo] || tipos['recarga'];
    const valor = Math.abs(parseFloat(tx.valor)).toFixed(2);
    const data = new Date(tx.created_at).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });

    const statusColors = {
      'completed': 'success',
      'pending': 'warning',
      'rejected': 'danger'
    };

    const statusClass = statusColors[tx.status] || 'secondary';

    return `
      <div class="transaction-item">
        <div class="transaction__info">
          <div class="transaction__description">
            <i class="fas ${tipo.icon}" style="color: var(--${statusClass === 'success' ? 'success' : statusClass === 'danger' ? 'danger' : 'warning'})"></i>
            ${tipo.label}
          </div>
          <div class="transaction__date">${data}</div>
          ${tx.status && tx.status !== 'completed' ? `<div class="transaction__status status-${statusClass}">${tx.status === 'pending' ? 'Pendente' : tx.status === 'rejected' ? 'Rejeitado' : tx.status}</div>` : ''}
        </div>
        <div class="transaction__amount ${tx.valor > 0 ? 'positive' : 'negative'}">
          ${tipo.sinal} R$ ${valor}
        </div>
      </div>
    `;
  },

<<<<<<< HEAD
=======
  createPaymentHistoryItem(tx) {
    const statusLabels = {
      'pending': 'Pendente',
      'approved': 'Aprovado',
      'canceled': 'Cancelado'
    };

    const statusColors = {
      'approved': 'success',
      'pending': 'warning',
      'canceled': 'danger'
    };

    const statusClass = statusColors[tx.status] || 'secondary';
    const valor = parseFloat(tx.valor).toFixed(2);
    const data = new Date(tx.data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
      <div class="transaction-item">
        <div class="transaction__info">
          <div class="transaction__description">
            <i class="fas fa-qrcode" style="color: var(--${statusClass === 'success' ? 'success' : statusClass === 'danger' ? 'danger' : 'warning'})"></i>
            Pagamento PIX
          </div>
          <div class="transaction__date">${data}</div>
          <div class="transaction__status status-${statusClass}">${statusLabels[tx.status] || tx.status}</div>
        </div>
        <div class="transaction__amount positive">
          + R$ ${valor}
        </div>
      </div>
    `;
  },

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
  setupWalletEventListeners() {
    document.querySelectorAll('.wallet__tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = e.currentTarget.dataset.tab;
        this.goToWalletTab(tab);
      });
    });

    const pixKeyTypeSelect = document.getElementById('pixKeyType');
    if (pixKeyTypeSelect) {
      pixKeyTypeSelect.addEventListener('change', () => {
        this.updatePixKeyHelp();
      });
      this.updatePixKeyHelp();
    }
  },

  updatePixKeyHelp() {
    const type = document.getElementById('pixKeyType')?.value || 'cpf';
    const help = document.getElementById('pixKeyHelp');
    
    const helps = {
      'cpf': 'Digite seu CPF sem pontuação: 00000000000',
      'email': 'Digite seu email: nome@exemplo.com',
      'telefone': 'Digite seu telefone com DDD: 11999999999',
      'aleatoria': 'Cole sua chave aleatória do PIX'
    };

    if (help) {
      help.textContent = helps[type] || '';
    }
  },

  // ========== EVENT LISTENERS =========
  setupEventListeners() {
    // Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (sidebarToggle && sidebar && sidebarOverlay) {
      // Toggle sidebar
      sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
        document.body.classList.toggle('sidebar-open');
      });

      // Close sidebar when clicking overlay
      sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.classList.remove('sidebar-open');
      });

      // Close sidebar when clicking close button
      const sidebarClose = document.getElementById('sidebarClose');
      if (sidebarClose) {
        sidebarClose.addEventListener('click', () => {
          sidebar.classList.remove('active');
          sidebarOverlay.classList.remove('active');
          document.body.classList.remove('sidebar-open');
        });
      }

      // Close sidebar on navigation link click (mobile)
      document.querySelectorAll('.sidebar__link').forEach(link => {
        link.addEventListener('click', () => {
          if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.classList.remove('sidebar-open');
          }
        });
      });
    }

    // Sidebar auth buttons
    const sidebarLoginBtn = document.getElementById('sidebarLoginBtn');
    const sidebarRegisterBtn = document.getElementById('sidebarRegisterBtn');
    const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');

    if (sidebarLoginBtn) {
      sidebarLoginBtn.addEventListener('click', () => {
        this.openModal('loginModal');
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('active');
          sidebarOverlay.classList.remove('active');
          document.body.classList.remove('sidebar-open');
        }
      });
    }

    if (sidebarRegisterBtn) {
      sidebarRegisterBtn.addEventListener('click', () => {
        this.openModal('registerModal');
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('active');
          sidebarOverlay.classList.remove('active');
          document.body.classList.remove('sidebar-open');
        }
      });
    }

    if (sidebarLogoutBtn) {
      sidebarLogoutBtn.addEventListener('click', () => {
        this.logout();
        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('active');
          sidebarOverlay.classList.remove('active');
          document.body.classList.remove('sidebar-open');
        }
      });
    }

    // Menu
    this.setupMenu();

    // Navegação
    document.querySelectorAll('.header__link').forEach(link => {
      link.addEventListener('click', (e) => {
        const page = e.target.dataset.page;
        if (page) {
          e.preventDefault();
          this.goToPage(page);
        }
      });
    });

    // User button
    this.updateUserBtn();

    // Filtros de produtos
    document.querySelectorAll('.filter__btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.state.currentFilter = e.target.dataset.filter;
        this.renderProducts();
      });
    });

<<<<<<< HEAD
=======
    // Busca de produtos
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.state.searchTerm = e.target.value.toLowerCase();
        this.renderProducts();
      });
    }

>>>>>>> 0078e3b6c5c44d907296ec3f11f0f235537ea8ac
    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => this.startCheckout());
    }

    // Form de checkout
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => this.processCheckout(e));
    }

    // Form de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const identifier = document.getElementById('loginIdentifier').value;
        const senha = document.getElementById('loginPassword').value;
        await this.login(identifier, senha);
      });
    }

    // Form de registro
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
          nome: document.getElementById('registerName').value,
          email: document.getElementById('registerEmail').value,
          cpf: document.getElementById('registerCPF').value,
          telefone: document.getElementById('registerPhone').value,
          senha: document.getElementById('registerPassword').value
        };
        await this.register(data);
      });
    }

    const adminSecretBtn = document.getElementById('adminSecretBtn');
    if (adminSecretBtn) {
      adminSecretBtn.addEventListener('click', () => {
        this.openModal('adminLoginModal');
      });
    }

    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
      adminLoginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const password = document.getElementById('adminPassword').value;
        await this.adminLogin(password);
      });
    }

    const adminProductForm = document.getElementById('adminProductForm');
    if (adminProductForm) {
      adminProductForm.addEventListener('submit', (e) => this.submitAdminProduct(e));
    }

    const adminThemeForm = document.getElementById('adminThemeForm');
    if (adminThemeForm) {
      adminThemeForm.addEventListener('submit', (e) => this.saveAdminTheme(e));
    }

    const adminBannerForm = document.getElementById('adminBannerForm');
    if (adminBannerForm) {
      adminBannerForm.addEventListener('submit', (e) => this.saveAdminBanner(e));
    }

    const adminEditWalletForm = document.getElementById('adminEditWalletForm');
    if (adminEditWalletForm) {
      adminEditWalletForm.addEventListener('submit', (e) => this.submitEditWalletForm(e));
    }

    // Product Details Modal
    const detailsAddToCartBtn = document.getElementById('detailsAddToCartBtn');
    if (detailsAddToCartBtn) {
      detailsAddToCartBtn.addEventListener('click', () => this.detailsAddToCart());
    }

    const detailsBuyBtn = document.getElementById('detailsBuyBtn');
    if (detailsBuyBtn) {
      detailsBuyBtn.addEventListener('click', () => this.detailsBuy());
    }

    // Fechar modals ao clicar no overlay
    document.querySelectorAll('.modal__overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        if (modal) {
          this.closeModal(modal.id);
        }
      });
    });
  }
};

// ========== INICIALIZAR APP ==========
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});