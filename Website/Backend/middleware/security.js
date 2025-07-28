const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const cors = require('cors');

// Rate limiting configuration
const createRateLimit = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      message: message || 'Too many requests from this IP, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
  });
};

// Security middleware configuration
const securityMiddleware = {
  // Basic security headers
  helmet: helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https:"],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: []
      }
    },
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" }
  }),

  // CORS configuration
  cors: cors({
    origin: ['http://sparkleclean-frontendsg.s3-website-ap-southeast-1.amazonaws.com', 'https://d7nbjem0ljy9c.cloudfront.net'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Cache-Control']
  }),

  // Rate limiting for different endpoints
  authRateLimit: createRateLimit(
    15 * 60 * 1000, // 15 minutes
    10000, // 10000 requests per window (relaxed for development)
    'Too many authentication attempts, please try again later.'
  ),

  apiRateLimit: createRateLimit(
    15 * 60 * 1000, // 15 minutes
    10000, // 10000 requests per window (relaxed for development)
    'Too many API requests, please try again later.'
  ),

  bookingRateLimit: createRateLimit(
    60 * 60 * 1000, // 1 hour
    10000, // 10000 booking requests per hour (relaxed for development)
    'Too many booking attempts, please try again later.'
  ),

  paymentRateLimit: createRateLimit(
    60 * 60 * 1000, // 1 hour
    10000, // 10000 payment attempts per hour (relaxed for development)
    'Too many payment attempts, please try again later.'
  ),

  // Input validation middleware
  validateInput: (req, res, next) => {
    // Sanitize request body
    if (req.body) {
      Object.keys(req.body).forEach(key => {
        if (typeof req.body[key] === 'string') {
          req.body[key] = req.body[key].trim();
        }
      });
    }

    // Sanitize query parameters
    if (req.query) {
      Object.keys(req.query).forEach(key => {
        if (typeof req.query[key] === 'string') {
          req.query[key] = req.query[key].trim();
        }
      });
    }

    next();
  },

  // Request size limiting
  requestSizeLimit: (req, res, next) => {
    const contentLength = parseInt(req.headers['content-length'] || '0');
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (contentLength > maxSize) {
      return res.status(413).json({
        message: 'Request entity too large. Maximum size is 10MB.'
      });
    }

    next();
  },

  // SQL injection prevention helper
  sanitizeSQL: (value) => {
    if (typeof value !== 'string') return value;
    
    // Remove common SQL injection patterns
    const dangerousPatterns = [
      /(\b(union|select|insert|update|delete|drop|create|alter|exec|execute|script)\b)/gi,
      /(\b(and|or)\b\s+\d+\s*=\s*\d+)/gi,
      /(\b(and|or)\b\s+['"]\w+['"]\s*=\s*['"]\w+['"])/gi,
      /(--|\/\*|\*\/|;)/g,
      /(\b(xp_|sp_)\w+)/gi
    ];

    let sanitized = value;
    dangerousPatterns.forEach(pattern => {
      sanitized = sanitized.replace(pattern, '');
    });

    return sanitized.trim();
  },

  // XSS prevention
  preventXSS: (req, res, next) => {
    const sanitizeValue = (value) => {
      if (typeof value !== 'string') return value;
      
      return value
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
    };

    // Sanitize request body
    if (req.body) {
      Object.keys(req.body).forEach(key => {
        req.body[key] = sanitizeValue(req.body[key]);
      });
    }

    // Sanitize query parameters
    if (req.query) {
      Object.keys(req.query).forEach(key => {
        req.query[key] = sanitizeValue(req.query[key]);
      });
    }

    next();
  },

  // Request logging middleware
  requestLogger: (req, res, next) => {
    const start = Date.now();
    
    res.on('finish', () => {
      const duration = Date.now() - start;
      const logData = {
        method: req.method,
        url: req.url,
        status: res.statusCode,
        duration: `${duration}ms`,
        ip: req.ip || req.connection.remoteAddress,
        userAgent: req.get('User-Agent')
      };

      // Log based on status code
      if (res.statusCode >= 400) {
        console.error('Request Error:', logData);
      } else {
        console.log('Request:', logData);
      }
    });

    next();
  },

  // Error handling middleware
  errorHandler: (err, req, res, next) => {
    console.error('Error:', err);

    // Don't leak error details in production
    const isProduction = process.env.NODE_ENV === 'production';
    
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: isProduction ? 'Invalid input data' : err.message
      });
    }

    if (err.name === 'UnauthorizedError') {
      return res.status(401).json({
        message: 'Authentication required'
      });
    }

    if (err.name === 'ForbiddenError') {
      return res.status(403).json({
        message: 'Access denied'
      });
    }

    // Default error
    res.status(500).json({
      message: isProduction ? 'Internal server error' : err.message
    });
  },

  // Security headers middleware
  securityHeaders: (req, res, next) => {
    // Prevent clickjacking
    res.setHeader('X-Frame-Options', 'DENY');
    
    // Prevent MIME type sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    
    // Enable XSS protection
    res.setHeader('X-XSS-Protection', '1; mode=block');
    
    // Referrer policy
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    
    // Permissions policy
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
    
    next();
  }
};

module.exports = securityMiddleware; 