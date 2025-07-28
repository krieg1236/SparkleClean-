import axios from 'axios';
import logger from './logger.js';
import validation from './validation.js';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: 'http://sparkle-backend-env.eba-irgimytm.ap-southeast-1.elasticbeanstalk.com/api',
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log API request
    logger.debug(`API Request: ${config.method?.toUpperCase()} ${config.url}`, {
      data: config.data,
      params: config.params
    });
    
    return config;
  },
  (error) => {
    logger.error('API Request Error', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    // Log successful API response
    logger.debug(`API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
      status: response.status,
      data: response.data
    });
    
    return response;
  },
  (error) => {
    // Enhanced error handling
    const errorResponse = {
      message: 'An unexpected error occurred',
      status: error.response?.status || 0,
      data: error.response?.data || null,
      config: error.config || null
    };

    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      switch (error.response.status) {
        case 401:
          errorResponse.message = 'Authentication required. Please log in again.';
          // Clear invalid token
          localStorage.removeItem('token');
          localStorage.removeItem('currentUser');
          // Redirect to login
          window.location.href = '/login';
          break;
        case 403:
          errorResponse.message = 'Access denied. You do not have permission to perform this action.';
          break;
        case 404:
          errorResponse.message = 'The requested resource was not found.';
          break;
        case 422:
          errorResponse.message = 'Validation error. Please check your input.';
          break;
        case 429:
          errorResponse.message = 'Too many requests. Please try again later.';
          break;
        case 500:
          errorResponse.message = 'Server error. Please try again later.';
          break;
        default:
          errorResponse.message = error.response.data?.message || 'Server error occurred.';
      }
    } else if (error.request) {
      // Network error
      errorResponse.message = 'Network error. Please check your internet connection.';
    } else {
      // Other error
      errorResponse.message = error.message || 'An unexpected error occurred.';
    }

    // Log error with context
    logger.error('API Response Error', error, {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: errorResponse.message
    });

    // Return standardized error
    return Promise.reject({
      ...error,
      userMessage: errorResponse.message
    });
  }
);

// Enhanced API functions with validation and error handling
export const auth = {
  register: async (userData) => {
    // Validate registration data
    const validationResult = validation.validateRegistrationData(userData);
    if (!validationResult.isValid) {
      const error = new Error('Please fix the validation errors');
      error.errors = validationResult.errors;
      throw error;
    }

    // Sanitize input
    const sanitizedData = {
      firstName: validation.sanitizeInput(userData.firstName),
      lastName: validation.sanitizeInput(userData.lastName),
      email: validation.sanitizeInput(userData.email),
      password: userData.password, // Don't sanitize password
      phone: validation.sanitizeInput(userData.phone)
    };

    logger.userAction('register_attempt', { email: sanitizedData.email });
    
    const response = await api.post('/auth/register', sanitizedData);
    
    logger.userAction('register_success', { email: sanitizedData.email });
    return response.data;
  },

  login: async (credentials) => {
    // Validate login data
    if (!validation.isValidEmail(credentials.email)) {
      throw new Error('Please enter a valid email address');
    }

    logger.userAction('login_attempt', { email: credentials.email });
    
    const response = await api.post('/auth/login', credentials);
    
    logger.userAction('login_success', { email: credentials.email });
    return response.data;
  }
};

export const services = {
  getAll: async () => {
    const response = await api.get('/services');
    return response.data;
  },

  getById: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid service ID');
    }
    const response = await api.get(`/services/${id}`);
    return response.data;
  }
};

export const bookings = {
  create: async (bookingData) => {
    // Validate booking data
    const validationResult = validation.validateBookingData(bookingData);
    if (!validationResult.isValid) {
      const error = new Error('Please fix the validation errors');
      error.errors = validationResult.errors;
      throw error;
    }

    // Sanitize input
    const sanitizedData = {
      ...bookingData,
      address: validation.sanitizeInput(bookingData.address),
      special_instructions: validation.sanitizeInput(bookingData.special_instructions),
      contact_phone: validation.sanitizeInput(bookingData.contact_phone)
    };

    logger.userAction('booking_create_attempt', { serviceId: sanitizedData.service_id });
    
    const response = await api.post('/bookings', sanitizedData);
    
    logger.userAction('booking_create_success', { 
      bookingId: response.data.id,
      serviceId: sanitizedData.service_id 
    });
    
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/bookings/all');
    return response.data;
  },

  getUserBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },

  getById: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid booking ID');
    }
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  },

  cancel: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid booking ID');
    }
    
    logger.userAction('booking_cancel_attempt', { bookingId: id });
    
    const response = await api.post(`/bookings/${id}/cancel`);
    
    logger.userAction('booking_cancel_success', { bookingId: id });
    return response.data;
  },

  updateStatus: async (id, status) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid booking ID');
    }
    
    const validStatuses = ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid booking status');
    }
    
    logger.userAction('booking_status_update', { bookingId: id, status });
    
    const response = await api.put(`/bookings/${id}/status`, { status });
    return response.data;
  }
};

export const payments = {
  create: async (paymentData) => {
    // Validate payment data
    const validationResult = validation.validatePaymentData(paymentData);
    if (!validationResult.isValid) {
      const error = new Error('Please fix the validation errors');
      error.errors = validationResult.errors;
      throw error;
    }

    logger.userAction('payment_attempt', { 
      bookingId: paymentData.booking_id,
      amount: paymentData.amount 
    });
    
    const response = await api.post('/payments', paymentData);
    
    logger.userAction('payment_success', { 
      paymentId: response.data.id,
      bookingId: paymentData.booking_id 
    });
    
    return response.data;
  },

  getById: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid payment ID');
    }
    const response = await api.get(`/payments/${id}`);
    return response.data;
  },

  updateStatus: async (id, status) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid payment ID');
    }
    
    const validStatuses = ['pending', 'completed', 'failed', 'refunded'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid payment status');
    }
    
    const response = await api.put(`/payments/${id}/status`, { status });
    return response.data;
  }
};

export const invoices = {
  create: async (invoiceData) => {
    if (!validation.isValidAmount(invoiceData.amount)) {
      throw new Error('Invalid invoice amount');
    }
    
    const response = await api.post('/invoices', invoiceData);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/invoices');
    return response.data;
  },

  getById: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid invoice ID');
    }
    const response = await api.get(`/invoices/${id}`);
    return response.data;
  },

  updateStatus: async (id, status) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid invoice ID');
    }
    
    const validStatuses = ['pending', 'paid', 'cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid invoice status');
    }
    
    const response = await api.put(`/invoices/${id}/status`, { status });
    return response.data;
  },

  getMonthlyStats: async (month, year) => {
    if (!month || !year || isNaN(month) || isNaN(year)) {
      throw new Error('Invalid month or year');
    }
    const response = await api.get(`/invoices/stats?month=${month}&year=${year}`);
    return response.data;
  }
};

export const reviews = {
  create: async (reviewData) => {
    // Validate review data
    const validationResult = validation.validateReviewData(reviewData);
    if (!validationResult.isValid) {
      const error = new Error('Please fix the validation errors');
      error.errors = validationResult.errors;
      throw error;
    }

    // Sanitize input
    const sanitizedData = {
      ...reviewData,
      comment: validation.sanitizeInput(reviewData.comment)
    };

    logger.userAction('review_create_attempt', { bookingId: sanitizedData.bookingId });
    
    const response = await api.post('/reviews', sanitizedData);
    
    logger.userAction('review_create_success', { 
      reviewId: response.data.id,
      bookingId: sanitizedData.bookingId 
    });
    
    return response.data;
  },

  getByBooking: async (bookingId) => {
    if (!bookingId || isNaN(bookingId)) {
      throw new Error('Invalid booking ID');
    }
    const response = await api.get(`/reviews/booking/${bookingId}`);
    return response.data;
  },

  getByService: async (serviceId) => {
    if (!serviceId || isNaN(serviceId)) {
      throw new Error('Invalid service ID');
    }
    const response = await api.get(`/reviews/service/${serviceId}`);
    return response.data;
  },

  update: async (bookingId, reviewData) => {
    if (!bookingId || isNaN(bookingId)) {
      throw new Error('Invalid booking ID');
    }
    
    const validationResult = validation.validateReviewData(reviewData);
    if (!validationResult.isValid) {
      const error = new Error('Please fix the validation errors');
      error.errors = validationResult.errors;
      throw error;
    }

    const sanitizedData = {
      ...reviewData,
      comment: validation.sanitizeInput(reviewData.comment)
    };

    const response = await api.put(`/reviews/booking/${bookingId}`, sanitizedData);
    return response.data;
  },

  delete: async (bookingId) => {
    if (!bookingId || isNaN(bookingId)) {
      throw new Error('Invalid booking ID');
    }
    const response = await api.delete(`/reviews/booking/${bookingId}`);
    return response.data;
  }
};

export const notifications = {
  getAll: async (limit = 20) => {
    if (limit && (isNaN(limit) || limit < 1 || limit > 100)) {
      throw new Error('Invalid limit parameter');
    }
    const response = await api.get(`/notifications?limit=${limit}`);
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await api.get('/notifications/unread-count');
    return response.data;
  },

  markAsRead: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid notification ID');
    }
    const response = await api.put(`/notifications/${id}/read`);
    return response.data;
  },

  markAllAsRead: async () => {
    const response = await api.put('/notifications/mark-all-read');
    return response.data;
  },

  delete: async (id) => {
    if (!id || isNaN(id)) {
      throw new Error('Invalid notification ID');
    }
    const response = await api.delete(`/notifications/${id}`);
    return response.data;
  }
};

// Export the axios instance for direct use if needed
export { api }; 