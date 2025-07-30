// Logging utility for debugging and monitoring
class Logger {
  constructor() {
    this.logs = [];
    this.maxLogs = 1000; // Keep last 1000 logs in memory
    this.isProduction = process.env.NODE_ENV === 'production';
  }

  // Add timestamp to log entries
  getTimestamp() {
    return new Date().toISOString();
  }

  // Get user context for logs
  getUserContext() {
    try {
      const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
      return {
        userId: user.id,
        email: user.email,
        isAdmin: user.isAdmin
      };
    } catch (error) {
      return { error: 'Failed to get user context' };
    }
  }

  // Get browser context
  getBrowserContext() {
    return {
      userAgent: navigator.userAgent,
      url: window.location.href,
      timestamp: this.getTimestamp()
    };
  }

  // Create log entry
  createLogEntry(level, message, data = null, error = null) {
    const logEntry = {
      level,
      message,
      data,
      error: error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : null,
      context: {
        user: this.getUserContext(),
        browser: this.getBrowserContext()
      }
    };

    // Add to memory logs
    this.logs.push(logEntry);
    
    // Keep only last maxLogs entries
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    return logEntry;
  }

  // Log levels
  info(message, data = null) {
    const logEntry = this.createLogEntry('info', message, data);
    if (!this.isProduction) {
      console.log(`[INFO] ${message}`, data || '');
    }
    this.sendToServer(logEntry);
  }

  warn(message, data = null) {
    const logEntry = this.createLogEntry('warn', message, data);
    if (!this.isProduction) {
      console.warn(`[WARN] ${message}`, data || '');
    }
    this.sendToServer(logEntry);
  }

  error(message, error = null, data = null) {
    const logEntry = this.createLogEntry('error', message, data, error);
    if (!this.isProduction) {
      console.error(`[ERROR] ${message}`, error || '', data || '');
    }
    this.sendToServer(logEntry);
  }

  debug(message, data = null) {
    if (!this.isProduction) {
      const logEntry = this.createLogEntry('debug', message, data);
      console.debug(`[DEBUG] ${message}`, data || '');
      this.sendToServer(logEntry);
    }
  }

  // API interaction logging
  apiCall(method, url, requestData = null, responseData = null, error = null) {
    const message = `API ${method} ${url}`;
    const data = {
      method,
      url,
      requestData,
      responseData,
      status: error ? 'failed' : 'success'
    };
    
    if (error) {
      this.error(message, error, data);
    } else {
      this.info(message, data);
    }
  }

  // User action logging
  userAction(action, details = null) {
    this.info(`User Action: ${action}`, details);
  }

  // Performance logging
  performance(operation, duration, details = null) {
    const data = {
      operation,
      duration,
      details
    };
    
    if (duration > 1000) {
      this.warn(`Slow operation: ${operation} took ${duration}ms`, data);
    } else {
      this.debug(`Performance: ${operation} took ${duration}ms`, data);
    }
  }

  // Send logs to server (in production)
  async sendToServer(logEntry) {
    if (!this.isProduction) return;

    try {
      // In production, you would send logs to your logging service
      // For now, we'll just store them locally
      const logsToSend = this.logs.filter(log => !log.sent);
      
      if (logsToSend.length > 0) {
        // This would be your actual logging endpoint
        // await fetch('/api/logs', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(logsToSend)
        // });
        
        // Mark as sent
        logsToSend.forEach(log => log.sent = true);
      }
    } catch (error) {
      console.error('Failed to send logs to server:', error);
    }
  }

  // Get logs for debugging
  getLogs(level = null, limit = 50) {
    let filteredLogs = this.logs;
    
    if (level) {
      filteredLogs = this.logs.filter(log => log.level === level);
    }
    
    return filteredLogs.slice(-limit);
  }

  // Clear logs
  clearLogs() {
    this.logs = [];
  }

  // Export logs for debugging
  exportLogs() {
    return JSON.stringify(this.logs, null, 2);
  }

  // Error boundary logging
  logErrorBoundary(error, errorInfo) {
    this.error('React Error Boundary caught an error', error, {
      componentStack: errorInfo.componentStack
    });
  }

  // Form validation logging
  logFormValidation(formName, errors) {
    if (Object.keys(errors).length > 0) {
      this.warn(`Form validation failed: ${formName}`, errors);
    }
  }

  // Authentication logging
  logAuth(action, success, details = null) {
    const message = `Authentication ${action}: ${success ? 'success' : 'failed'}`;
    if (success) {
      this.info(message, details);
    } else {
      this.warn(message, details);
    }
  }

  // Booking logging
  logBooking(action, bookingId, details = null) {
    this.info(`Booking ${action}`, { bookingId, ...details });
  }

  // Payment logging
  logPayment(action, paymentId, details = null) {
    this.info(`Payment ${action}`, { paymentId, ...details });
  }
}

// Create singleton instance
const logger = new Logger();

// Export logger instance and utility functions
export default logger;

// Export utility functions for common logging patterns
export const logUtils = {
  // Performance measurement
  measurePerformance: (operation, fn) => {
    const start = performance.now();
    const result = fn();
    const duration = performance.now() - start;
    logger.performance(operation, duration);
    return result;
  },

  // Async performance measurement
  measureAsyncPerformance: async (operation, fn) => {
    const start = performance.now();
    const result = await fn();
    const duration = performance.now() - start;
    logger.performance(operation, duration);
    return result;
  },

  // API call wrapper with logging
  apiCall: async (method, url, data = null) => {
    try {
      logger.apiCall(method, url, data);
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: data ? JSON.stringify(data) : null
      });
      
      const responseData = await response.json();
      logger.apiCall(method, url, data, responseData);
      
      if (!response.ok) {
        throw new Error(responseData.message || 'API call failed');
      }
      
      return responseData;
    } catch (error) {
      logger.apiCall(method, url, data, null, error);
      throw error;
    }
  }
}; 