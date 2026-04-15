// ========== CARTEIRA / WALLET ==========

// Navegar às abas de carteira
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

// Carregar página de carteira
async loadWalletPage() {
  if (!this.state.user) {
    this.showToast('Faça login para acessar sua carteira', 'error');
    this.openModal('loginModal');
    return;
  }

  await this.loadWalletBalance();
  await this.loadWalletTransactions();
  await this.loadPixKeys();
  this.setupWalletEventListeners();
},

// Carregar saldo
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

// Iniciar recarga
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

    // Simular QR Code (em produção, use a API do Mercado Pago)
    const qrCode = await this.generateQRCode();
    this.showRechargePayment(result.rechargeId, valor, qrCode);

  } catch (err) {
    console.error('Erro ao iniciar recarga:', err);
    this.showToast('Erro ao iniciar recarga', 'error');
  }
},

// Gerar QR Code (mock)
async generateQRCode() {
  // Em produção, integrar com Mercado Pago para gerar um QR Code real
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Recarga%20de%20saldo`;
},

// Mostrar pagamento de recarga
showRechargePayment(rechargeId, valor, qrCode) {
  this.showToast(`✅ Recarga de R$ ${valor.toFixed(2)} criada. Escaneie o QR Code para pagar.`);
  
  // Aqui você mostraria um modal com o QR Code
  // Por enquanto apenas confirmamos após alguns segundos
  setTimeout(() => {
    this.confirmRechargeMock(rechargeId);
  }, 3000);
},

// Confirmar recarga (mock para demo)
async confirmRechargeMock(rechargeId) {
  try {
    const result = await API.confirmRecharge(rechargeId);
    if (result.success) {
      this.showToast('✅ Saldo adicionado com sucesso!');
      document.getElementById('rechargeAmount').value = '';
      await this.loadWalletBalance();
    }
  } catch (err) {
    console.error('Erro ao confirmar recarga:', err);
  }
},

// Definir valor de recarga padrão
setRechargeAmount(amount) {
  document.getElementById('rechargeAmount').value = amount.toString();
},

// Salvar chave PIX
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

// Carregar chaves PIX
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
        <div class="pix-key__card">
          <div class="pix-key__icon">
            ${this.getPixKeyIcon(key.tipo_chave)}
          </div>
          <div class="pix-key__type">${this.formatPixKeyType(key.tipo_chave)}</div>
          <div class="pix-key__value">${key.chave_pix}</div>
          <div class="pix-key__actions">
            <button type="button" class="pix-key__btn pix-key__btn--delete" onclick="app.deletePixKey(${key.id})">
              <i class="fas fa-trash"></i> Remover
            </button>
          </div>
        </div>
      `).join('');

      // Atualizar select de chaves no saque
      const select = document.getElementById('withdrawPixKey');
      if (select) {
        select.innerHTML = '<option value="">Selecione sua chave PIX...</option>' +
          result.data.map(key => 
            `<option value="${key.chave_pix}" data-tipo="${key.tipo_chave}">
              ${this.formatPixKeyType(key.tipo_chave)}: ${key.chave_pix}
            </option>`
          ).join('');
      }
    } else {
      list.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">Nenhuma chave PIX cadastrada</p>';
    }
  } catch (err) {
    console.error('Erro ao carregar chaves PIX:', err);
  }
},

// Ícone para tipo de chave PIX
getPixKeyIcon(tipo) {
  const icons = {
    'cpf': '👤',
    'email': '📧',
    'telefone': '📞',
    'aleatoria': '🔑'
  };
  return icons[tipo] || '🔑';
},

// Formatar tipo de chave
formatPixKeyType(tipo) {
  const tipos = {
    'cpf': 'CPF',
    'email': 'Email',
    'telefone': 'Telefone',
    'aleatoria': 'Chave Aleatória'
  };
  return tipos[tipo] || tipo;
},

// Remover chave PIX
async deletePixKey(keyId) {
  if (!confirm('Tem certeza que deseja remover esta chave PIX?')) return;
  
  // Implementar delete no backend se necessário
  this.showToast('Chave removida');
  await this.loadPixKeys();
},

// Solicitar saque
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

  // Verificar saldo
  if (valor > this.state.walletBalance) {
    this.showToast('Saldo insuficiente', 'error');
    return;
  }

  try {
    // Aqui você precisaria validar a senha no backend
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
    await this.loadWalletTransactions();
  } catch (err) {
    console.error('Erro ao solicitar saque:', err);
    this.showToast('Erro ao solicitar saque', 'error');
  }
},

// Carregar histórico de transações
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

// Criar item de transação
createTransactionItem(tx) {
  const tipos = {
    'recarga': { icon: 'fa-plus-circle', label: 'Recarga', class: 'recarga', sinal: '+' },
    'compra': { icon: 'fa-shopping-bag', label: 'Compra', class: 'compra', sinal: '-' },
    'saque': { icon: 'fa-arrow-down', label: 'Saque', class: 'saque', sinal: '-' },
    'reembolso': { icon: 'fa-redo', label: 'Reembolso', class: 'recarga', sinal: '+' }
  };

  const tipo = tipos[tx.tipo] || tipos['recarga'];
  const valor = parseFloat(tx.valor).toFixed(2);
  const data = new Date(tx.created_at).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return `
    <div class="transaction__item">
      <div class="transaction__info">
        <div class="transaction__icon ${tipo.class}">
          <i class="fas ${tipo.icon}"></i>
        </div>
        <div class="transaction__details">
          <h5>${tipo.label}</h5>
          <p>${tx.descricao || `${tipo.label} realizada`}</p>
          <small>${data}</small>
        </div>
      </div>
      <div class="transaction__amount">
        <div class="transaction__amount-value ${tx.valor > 0 ? 'positive' : 'negative'}">
          ${tipo.sinal} R$ ${valor}
        </div>
        <div class="transaction__amount-balance">
          Saldo: R$ ${parseFloat(tx.saldo_novo).toFixed(2)}
        </div>
      </div>
    </div>
  `;
},

// Setup event listeners para carteira
setupWalletEventListeners() {
  // Event listeners para abas da carteira
  document.querySelectorAll('.wallet__tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = e.currentTarget.dataset.tab;
      this.goToWalletTab(tab);
    });
  });

  // Validar tipo de chave PIX
  const pixKeyTypeSelect = document.getElementById('pixKeyType');
  if (pixKeyTypeSelect) {
    pixKeyTypeSelect.addEventListener('change', () => {
      this.updatePixKeyHelp();
    });
    this.updatePixKeyHelp();
  }
},

// Atualizar ajuda sobre chave PIX
updatePixKeyHelp() {
  const type = document.getElementById('pixKeyType').value;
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
}
