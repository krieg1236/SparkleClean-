const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const auth = require('../middleware/auth');

// Public routes (no authentication required)
router.get('/booking/:bookingId', reviewController.getBookingReview);
router.get('/service/:serviceId', reviewController.getServiceReviews);

// Protected routes (authentication required)
router.post('/', auth, reviewController.createReview);
router.put('/booking/:bookingId', auth, reviewController.updateReview);
router.delete('/booking/:bookingId', auth, reviewController.deleteReview);

module.exports = router; 