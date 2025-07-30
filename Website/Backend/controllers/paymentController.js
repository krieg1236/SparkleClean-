const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Service = require('../models/Service');

exports.createPayment = async (req, res) => {
  try {
    const { 
      booking_id, 
      amount, 
      payment_method, 
      cardholder_name, 
      email 
    } = req.body;

    // Check if booking exists and belongs to user
    const booking = await Booking.findById(booking_id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    if (booking.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to make payment for this booking' });
    }

    // Check if payment already exists
    const existingPayment = await Payment.findByBookingId(booking_id);
    if (existingPayment) {
      return res.status(400).json({ message: 'Payment already exists for this booking' });
    }

    // Get service details for amount validation
    const service = await Service.findById(booking.service_id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Validate amount
    if (parseFloat(amount) !== parseFloat(service.price)) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }

    // Generate a mock transaction ID (in real app, this would come from payment gateway)
    const transactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create payment
    const paymentId = await Payment.create({
      bookingId: booking_id,
      amount: parseFloat(amount),
      paymentMethod: payment_method,
      transactionId,
      cardholderName: cardholder_name,
      email: email
    });

    const payment = await Payment.findById(paymentId);
    
    // Update booking status to confirmed
    await Booking.updateStatus(booking_id, 'confirmed');
    
    res.status(201).json(payment);
  } catch (error) {
    console.error('Create payment error:', error);
    res.status(500).json({ message: 'Error creating payment' });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Check if the payment belongs to the user
    const booking = await Booking.findById(payment.booking_id);
    if (booking.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to view this payment' });
    }

    res.json(payment);
  } catch (error) {
    console.error('Get payment error:', error);
    res.status(500).json({ message: 'Error fetching payment' });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const payment = await Payment.findById(req.params.id);
    
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

    // Check if the payment belongs to the user
    const booking = await Booking.findById(payment.booking_id);
    if (booking.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to update this payment' });
    }

    const success = await Payment.updateStatus(req.params.id, status);
    if (!success) {
      return res.status(500).json({ message: 'Error updating payment status' });
    }

    // If payment is completed, update booking status
    if (status === 'completed') {
      await Booking.updateStatus(payment.booking_id, 'confirmed');
    }

    res.json({ message: 'Payment status updated successfully' });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({ message: 'Error updating payment status' });
  }
}; 