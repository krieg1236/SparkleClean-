const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const securityMiddleware = require('./middleware/security');
const logger = require('./utils/logger');
dotenv.config();

const authRoutes = require('./routes/auth');
const serviceRoutes = require('./routes/services');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments');
const adminRoutes = require('./routes/admin');
const invoiceRoutes = require('./routes/invoices');
const reviewRoutes = require('./routes/reviews');
const notificationRoutes = require('./routes/notifications');

const app = express();

// Trust proxy for HTTPS termination
app.set('trust proxy', true);

// Security middleware
app.use(securityMiddleware.helmet);
app.use(securityMiddleware.cors);
app.use(securityMiddleware.securityHeaders);
app.use(securityMiddleware.requestLogger);
app.use(securityMiddleware.validateInput);
app.use(securityMiddleware.requestSizeLimit);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes with rate limiting
app.use('/api/auth', securityMiddleware.authRateLimit, authRoutes);
app.use('/api/services', securityMiddleware.apiRateLimit, serviceRoutes);
app.use('/api/bookings', securityMiddleware.bookingRateLimit, bookingRoutes);
app.use('/api/payments', securityMiddleware.paymentRateLimit, paymentRoutes);
app.use('/api/admin', securityMiddleware.apiRateLimit, adminRoutes);
app.use('/api/invoices', securityMiddleware.apiRateLimit, invoiceRoutes);
app.use('/api/reviews', securityMiddleware.apiRateLimit, reviewRoutes);
app.use('/api/notifications', securityMiddleware.apiRateLimit, notificationRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ 
    message: 'SparkleClean Backend Running',
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Do NOT add any wildcard or catch-all route here!
// Only the error handler should be at the end.

// Error handling middleware
app.use(securityMiddleware.errorHandler);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
}); 