const paymentService = require('../services/paymentService');

function formatStatus(status) {
  if (!status) return 'pending';
  return ['pending', 'approved', 'canceled'].includes(status) ? status : 'pending';
}

exports.createPagamento = async (req, res) => {
  try {
    const { userId, valor, description, email, firstName, lastName } = req.body;

    if (!userId || !valor || parseFloat(valor) <= 0) {
      return res.status(400).json({ success: false, message: 'Dados de pagamento inválidos' });
    }

    const payer = {
      email: email || `cliente-${userId}@example.com`,
      first_name: firstName || `Cliente`,
      last_name: lastName || ''
    };

    const payment = await paymentService.createPagamento({
      usuarioId: userId,
      valor,
      payer,
      description: description || `Pagamento PIX - usuário ${userId}`
    });

    res.json({
      success: true,
      data: {
        payment_id: payment.paymentId,
        qr_code: payment.qrCode,
        qr_code_base64: payment.qrCodeBase64,
        amount: payment.amount
      }
    });
  } catch (err) {
    console.error('❌ Erro em createPagamento:', err);
    res.status(500).json({ success: false, message: err.message || 'Erro ao criar pagamento' });
  }
};

exports.webhook = async (req, res) => {
  try {
    const payload = req.body || {};
    const paymentId = payload.data?.id || payload.data?.payment_id || payload.id || null;

    if (!paymentId) {
      return res.status(400).json({ success: false, message: 'payment_id não encontrado no webhook' });
    }

    const status = await paymentService.syncPaymentStatus(paymentId);
    res.json({ success: true, status });
  } catch (err) {
    console.error('❌ Erro em webhook:', err);
    res.status(500).json({ success: false, message: err.message || 'Erro ao processar webhook' });
  }
};

exports.statusPagamento = async (req, res) => {
  try {
    const paymentId = req.params.paymentId;
    if (!paymentId) {
      return res.status(400).json({ success: false, message: 'payment_id obrigatório' });
    }

    const status = await paymentService.getPaymentStatus(paymentId);
    if (!status) {
      return res.status(404).json({ success: false, message: 'Pagamento não encontrado' });
    }

    res.json({ success: true, status: formatStatus(status) });
  } catch (err) {
    console.error('❌ Erro em statusPagamento:', err);
    res.status(500).json({ success: false, message: err.message || 'Erro ao obter status' });
  }
};

exports.historicoUsuario = async (req, res) => {
  try {
    const usuarioId = req.params.usuarioId;
    if (!usuarioId) {
      return res.status(400).json({ success: false, message: 'usuario_id obrigatório' });
    }

    const historico = await paymentService.getHistorico(usuarioId);
    res.json({ success: true, data: historico });
  } catch (err) {
    console.error('❌ Erro em historicoUsuario:', err);
    res.status(500).json({ success: false, message: err.message || 'Erro ao obter histórico' });
  }
};
