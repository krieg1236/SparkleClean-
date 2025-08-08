const Invoice = require('../models/Invoice');
const Booking = require('../models/Booking');

exports.createInvoice = async (req, res) => {
  try {
    const { bookingId, amount, billingDetails } = req.body;
    const userId = req.user.userId;

    // Verify booking exists and belongs to user
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.user_id !== userId) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Create invoice
    const invoiceId = await Invoice.create({
      bookingId,
      userId,
      amount,
      billingDetails
    });

    const invoice = await Invoice.findById(invoiceId);
    res.status(201).json(invoice);
  } catch (error) {
    console.error('Create invoice error:', error);
    res.status(500).json({ message: 'Error creating invoice' });
  }
};

exports.getUserInvoices = async (req, res) => {
  try {
    const userId = req.user.userId;
    const invoices = await Invoice.findByUserId(userId);
    res.json(invoices);
  } catch (error) {
    console.error('Get invoices error:', error);
    res.status(500).json({ message: 'Error fetching invoices' });
  }
};

exports.getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    // Check if invoice belongs to user
    if (invoice.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to view this invoice' });
    }

    res.json(invoice);
  } catch (error) {
    console.error('Get invoice error:', error);
    res.status(500).json({ message: 'Error fetching invoice' });
  }
};

exports.updateInvoiceStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const invoiceId = req.params.id;
    
    const invoice = await Invoice.findById(invoiceId);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    // Check if invoice belongs to user
    if (invoice.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this invoice' });
    }

    const success = await Invoice.updateStatus(invoiceId, status);
    if (!success) {
      return res.status(500).json({ message: 'Error updating invoice status' });
    }

    const updatedInvoice = await Invoice.findById(invoiceId);
    res.json(updatedInvoice);
  } catch (error) {
    console.error('Update invoice status error:', error);
    res.status(500).json({ message: 'Error updating invoice status' });
  }
};

exports.getMonthlyStats = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { month, year } = req.query;
    
    const currentDate = new Date();
    const targetMonth = month || currentDate.getMonth() + 1;
    const targetYear = year || currentDate.getFullYear();

    const stats = await Invoice.getMonthlyStats(userId, targetMonth, targetYear);
    res.json(stats);
  } catch (error) {
    console.error('Get monthly stats error:', error);
    res.status(500).json({ message: 'Error fetching monthly statistics' });
  }
}; 