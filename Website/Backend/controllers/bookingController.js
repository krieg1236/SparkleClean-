const Booking = require('../models/Booking');
const Service = require('../models/Service');

exports.createBooking = async (req, res) => {
  try {
    console.log('Create booking request received:', req.body);
    console.log('User ID from token:', req.user.userId);

    const {
      service_id,
      booking_date,
      booking_time,
      address,
      special_instructions,
      contact_phone
    } = req.body;
    const userId = req.user.userId;

    console.log('Parsed booking data:', {
      service_id,
      booking_date,
      booking_time,
      address,
      special_instructions,
      contact_phone,
      userId
    });

    // Check if service exists
    const service = await Service.findById(service_id);
    if (!service) {
      console.log('Service not found for ID:', service_id);
      return res.status(404).json({ message: 'Service not found' });
    }
    console.log('Service found:', service);

    // Check availability
    const isAvailable = await Booking.checkAvailability(service_id, booking_date, booking_time);
    console.log('Availability check result:', isAvailable);
    if (!isAvailable) {
      return res.status(400).json({ message: 'This time slot is not available' });
    }

    // Create booking
    console.log('Creating booking with data:', {
      userId,
      serviceId: service_id,
      bookingDate: booking_date,
      bookingTime: booking_time,
      address,
      specialInstructions: special_instructions,
      contactPhone: contact_phone
    });

    const bookingId = await Booking.create({
      userId,
      serviceId: service_id,
      bookingDate: booking_date,
      bookingTime: booking_time,
      address,
      specialInstructions: special_instructions,
      contactPhone: contact_phone
    });

    console.log('Booking created with ID:', bookingId);

    const booking = await Booking.findById(bookingId);
    console.log('Retrieved booking:', booking);

    res.status(201).json(booking);
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Error creating booking', error: error.message });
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

// Get all bookings (for admin/calendar view)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll();
    res.json(bookings);
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ message: 'Error fetching bookings' });
  }
};

// Update booking status (for real-time tracking)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const success = await Booking.updateStatus(bookingId, status);
    if (!success) {
      return res.status(500).json({ message: 'Error updating booking status' });
    }

    const updatedBooking = await Booking.findById(bookingId);
    res.json(updatedBooking);
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ message: 'Error updating booking status' });
  }
};