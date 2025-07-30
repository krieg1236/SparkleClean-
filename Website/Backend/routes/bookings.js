const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');

// All booking routes require authentication
router.use(auth);

router.post('/', bookingController.createBooking);
router.get('/', bookingController.getUserBookings);
router.get('/all', bookingController.getAllBookings);
router.get('/:id', bookingController.getBookingById);
router.post('/:id/cancel', bookingController.cancelBooking);
router.put('/:id/status', bookingController.updateBookingStatus);

module.exports = router;