const express = require('express');
const paymentController = require('../controllers/paymentController');

const router = express.Router();

router.post('/pagamentos/create', paymentController.createPagamento);
router.post('/payment/create-pix', paymentController.createPagamento);
router.post('/webhook', paymentController.webhook);
router.get('/status-pagamento/:paymentId', paymentController.statusPagamento);
router.get('/payment/check/:paymentId', paymentController.statusPagamento);
router.get('/historico/:usuarioId', paymentController.historicoUsuario);

module.exports = router;
