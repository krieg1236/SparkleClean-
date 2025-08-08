const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoiceController');
const auth = require('../middleware/auth');

// All invoice routes require authentication
router.use(auth);

router.post('/', invoiceController.createInvoice);
router.get('/', invoiceController.getUserInvoices);
router.get('/stats', invoiceController.getMonthlyStats);
router.get('/:id', invoiceController.getInvoiceById);
router.put('/:id/status', invoiceController.updateInvoiceStatus);

module.exports = router; 