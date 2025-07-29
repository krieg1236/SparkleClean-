const winston = require('winston');
const path = require('path');

// Define log levels
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

// Define colors for each level
const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'magenta',
  debug: 'white',
};

// Tell winston that you want to link the colors
winston.addColors(colors);

// Define which level to log based on environment
const level = () => {
  const env = process.env.NODE_ENV || 'development';
  const isDevelopment = env === 'development';
  return isDevelopment ? 'debug' : 'warn';
};

// Define format for logs
const format = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss:ms' }),
  winston.format.colorize({ all: true }),
  winston.format.printf(
    (info) => `${info.timestamp} ${info.level}: ${info.message}`,
  ),
);

// Define transports
const transports = [
  // Console transport
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
    )
  }),
  
  // File transport for errors
  new winston.transports.File({
    filename: path.join(__dirname, '../logs/error.log'),
    level: 'error',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    )
  }),
  
  // File transport for all logs
  new winston.transports.File({
    filename: path.join(__dirname, '../logs/combined.log'),
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json()
    )
  })
];

// Create the logger
const logger = winston.createLogger({
  level: level(),
  levels,
  format,
  transports,
});

// Create a stream object for Morgan
logger.stream = {
  write: (message) => {
    logger.http(message.trim());
  },
};

// Helper functions for specific logging scenarios
logger.logAPI = (req, res, duration) => {
  const logData = {
    method: req.method,
    url: req.url,
    status: res.statusCode,
    duration: `${duration}ms`,
    ip: req.ip || req.connection.remoteAddress,
    userAgent: req.get('User-Agent'),
    userId: req.user?.id || 'anonymous'
  };

  if (res.statusCode >= 400) {
    logger.error('API Error', logData);
  } else {
    logger.info('API Request', logData);
  }
};

logger.logAuth = (action, success, details = {}) => {
  const message = `Authentication ${action}: ${success ? 'SUCCESS' : 'FAILED'}`;
  const logData = {
    action,
    success,
    ...details
  };

  if (success) {
    logger.info(message, logData);
  } else {
    logger.warn(message, logData);
  }
};

logger.logBooking = (action, bookingId, details = {}) => {
  logger.info(`Booking ${action}`, {
    bookingId,
    ...details
  });
};

logger.logPayment = (action, paymentId, details = {}) => {
  logger.info(`Payment ${action}`, {
    paymentId,
    ...details
  });
};

logger.logError = (error, context = {}) => {
  logger.error('Application Error', {
    message: error.message,
    stack: error.stack,
    ...context
  });
};

logger.logSecurity = (event, details = {}) => {
  logger.warn(`Security Event: ${event}`, details);
};

logger.logPerformance = (operation, duration, details = {}) => {
  if (duration > 1000) {
    logger.warn(`Slow Operation: ${operation}`, {
      duration: `${duration}ms`,
      ...details
    });
  } else {
    logger.debug(`Performance: ${operation}`, {
      duration: `${duration}ms`,
      ...details
    });
  }
};

module.exports = logger; 