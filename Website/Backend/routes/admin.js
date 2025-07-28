const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

// Apply both auth middlewares to all admin routes
router.use(auth);
router.use(adminAuth);

// Get recent users
router.get('/users', adminController.getRecentUsers);

// Get recent bookings
router.get('/bookings', adminController.getRecentBookings);

module.exports = router; 