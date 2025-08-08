const Review = require('../models/Review');
const Booking = require('../models/Booking');

exports.createReview = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;
    const userId = req.user.userId;

    // Verify booking exists and belongs to user
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.user_id !== userId) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking is completed
    if (booking.status !== 'completed') {
      return res.status(400).json({ message: 'Can only review completed bookings' });
    }

    // Check if review already exists
    const existingReview = await Review.findByBookingId(bookingId);
    if (existingReview) {
      return res.status(400).json({ message: 'Review already exists for this booking' });
    }

    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    // Create review
    const reviewId = await Review.create({
      bookingId,
      userId,
      rating,
      comment
    });

    const review = await Review.findByBookingId(bookingId);
    res.status(201).json(review);
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ message: 'Error creating review' });
  }
};

exports.getBookingReview = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const review = await Review.findByBookingId(bookingId);
    
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.json(review);
  } catch (error) {
    console.error('Get review error:', error);
    res.status(500).json({ message: 'Error fetching review' });
  }
};

exports.getServiceReviews = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const reviews = await Review.findByServiceId(serviceId);
    const averageRating = await Review.getServiceAverageRating(serviceId);
    
    res.json({
      reviews,
      averageRating: averageRating.average_rating || 0,
      totalReviews: averageRating.total_reviews || 0
    });
  } catch (error) {
    console.error('Get service reviews error:', error);
    res.status(500).json({ message: 'Error fetching service reviews' });
  }
};

exports.updateReview = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.userId;

    // Verify booking exists and belongs to user
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.user_id !== userId) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if review exists
    const existingReview = await Review.findByBookingId(bookingId);
    if (!existingReview) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    // Update review
    const success = await Review.update(bookingId, { rating, comment });
    if (!success) {
      return res.status(500).json({ message: 'Error updating review' });
    }

    const updatedReview = await Review.findByBookingId(bookingId);
    res.json(updatedReview);
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ message: 'Error updating review' });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const userId = req.user.userId;

    // Verify booking exists and belongs to user
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.user_id !== userId) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Delete review
    const success = await Review.delete(bookingId);
    if (!success) {
      return res.status(500).json({ message: 'Error deleting review' });
    }

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ message: 'Error deleting review' });
  }
}; 