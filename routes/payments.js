const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middlewares/auth');

router.use(auth);

router.post('/initialize', paymentController.initializePayment);
router.get('/verify', paymentController.verifyPayment);
router.get('/transactions', paymentController.getTransactions);

// Webhook endpoint (no auth required)
router.post('/webhook/paystack', 
    express.raw({ type: 'application/json' }), 
    paymentController.paystackWebhook
);

module.exports = router;