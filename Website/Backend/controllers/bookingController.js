const Booking = require('../models/Booking');
const Service = require('../models/Service');

exports.createBooking = async (req, res) => {
  try {
    const {
      service_id,
      booking_date,
      booking_time,
      address,
      special_instructions,
      contact_phone
    } = req.body;
    const userId = req.user.userId;

    // Check if service exists
    const service = await Service.findById(service_id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    // Check availability
    const isAvailable = await Booking.checkAvailability(service_id, booking_date, booking_time);
    if (!isAvailable) {
      return res.status(400).json({ message: 'This time slot is not available' });
    }

    // Create booking
    const bookingId = await Booking.create({
      userId,
      serviceId: service_id,
      bookingDate: booking_date,
      bookingTime: booking_time,
      address,
      specialInstructions: special_instructions,
      contactPhone: contact_phone
    });

    const booking = await Booking.findById(bookingId);
    res.status(201).json(booking);
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Error creating booking' });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.userId;
    const bookings = await Booking.findByUserId(userId);
    res.json(bookings);
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Error fetching bookings' });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if the booking belongs to the user
    if (booking.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Error fetching booking' });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if the booking belongs to the user
    if (booking.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    // Check if booking can be cancelled
    if (booking.status === 'completed' || booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Booking cannot be cancelled' });
    }

    const success = await Booking.updateStatus(req.params.id, 'cancelled');
    if (!success) {
      return res.status(500).json({ message: 'Error cancelling booking' });
    }

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Error cancelling booking' });
  }
};