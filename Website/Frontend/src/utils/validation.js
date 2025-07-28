// Validation utility functions
export const validation = {
  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Password validation (minimum 8 characters, at least one letter and one number)
  isValidPassword: (password) => {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  },

  // Phone number validation (basic US format)
  isValidPhone: (phone) => {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-()]/g, ''));
  },

  // Name validation (letters, spaces, hyphens, apostrophes)
  isValidName: (name) => {
    const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
    return nameRegex.test(name.trim());
  },

  // Address validation (basic)
  isValidAddress: (address) => {
    return address.trim().length >= 10 && address.trim().length <= 200;
  },

  // Date validation (not in the past)
  isValidFutureDate: (date) => {
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  },

  // Time validation (business hours 8 AM - 6 PM)
  isValidBusinessTime: (time) => {
    const [hours] = time.split(':').map(Number);
    return hours >= 8 && hours < 18;
  },

  // Amount validation (positive number with up to 2 decimal places)
  isValidAmount: (amount) => {
    const amountRegex = /^\d+(\.\d{1,2})?$/;
    return amountRegex.test(amount) && parseFloat(amount) > 0;
  },

  // Rating validation (1-5 stars)
  isValidRating: (rating) => {
    return Number.isInteger(rating) && rating >= 1 && rating <= 5;
  },

  // Comment validation (not empty, reasonable length)
  isValidComment: (comment) => {
    const trimmed = comment.trim();
    return trimmed.length >= 10 && trimmed.length <= 500;
  },

  // Credit card number validation (basic Luhn algorithm)
  isValidCreditCard: (cardNumber) => {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (!/^\d{13,19}$/.test(cleaned)) return false;
    
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i]);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  },

  // CVV validation (3-4 digits)
  isValidCVV: (cvv) => {
    return /^\d{3,4}$/.test(cvv);
  },

  // Expiry date validation (MM/YY format, not expired)
  isValidExpiryDate: (expiry) => {
    const [month, year] = expiry.split('/');
    const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
    const today = new Date();
    return expiryDate > today;
  },

  // Sanitize input (remove potentially dangerous characters)
  sanitizeInput: (input) => {
    if (typeof input !== 'string') return input;
    return input
      .replace(/[<>]/g, '') // Remove < and >
      .replace(/javascript:/gi, '') // Remove javascript: protocol
      .trim();
  },

  // Validate booking data
  validateBookingData: (bookingData) => {
    const errors = {};
    
    if (!bookingData.service_id) {
      errors.service_id = 'Service selection is required';
    }
    
    if (!bookingData.booking_date) {
      errors.booking_date = 'Booking date is required';
    } else if (!validation.isValidFutureDate(bookingData.booking_date)) {
      errors.booking_date = 'Booking date must be in the future';
    }
    
    if (!bookingData.booking_time) {
      errors.booking_time = 'Booking time is required';
    } else if (!validation.isValidBusinessTime(bookingData.booking_time)) {
      errors.booking_time = 'Booking time must be between 8 AM and 6 PM';
    }
    
    if (bookingData.address && !validation.isValidAddress(bookingData.address)) {
      errors.address = 'Please enter a valid address (10-200 characters)';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validate user registration data
  validateRegistrationData: (userData) => {
    const errors = {};
    
    if (!userData.firstName || !validation.isValidName(userData.firstName)) {
      errors.firstName = 'Please enter a valid first name (2-50 characters)';
    }
    
    if (!userData.lastName || !validation.isValidName(userData.lastName)) {
      errors.lastName = 'Please enter a valid last name (2-50 characters)';
    }
    
    if (!userData.email || !validation.isValidEmail(userData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!userData.password || !validation.isValidPassword(userData.password)) {
      errors.password = 'Password must be at least 8 characters with letters and numbers';
    }
    
    if (userData.phone && !validation.isValidPhone(userData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validate payment data
  validatePaymentData: (paymentData) => {
    const errors = {};
    
    if (!paymentData.cardholderName || !validation.isValidName(paymentData.cardholderName)) {
      errors.cardholderName = 'Please enter a valid cardholder name';
    }
    
    if (!paymentData.cardNumber || !validation.isValidCreditCard(paymentData.cardNumber)) {
      errors.cardNumber = 'Please enter a valid credit card number';
    }
    
    if (!paymentData.cvv || !validation.isValidCVV(paymentData.cvv)) {
      errors.cvv = 'Please enter a valid CVV (3-4 digits)';
    }
    
    if (!paymentData.expiryDate || !validation.isValidExpiryDate(paymentData.expiryDate)) {
      errors.expiryDate = 'Please enter a valid expiry date (MM/YY)';
    }
    
    if (!paymentData.amount || !validation.isValidAmount(paymentData.amount)) {
      errors.amount = 'Please enter a valid amount';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Validate review data
  validateReviewData: (reviewData) => {
    const errors = {};
    
    if (!validation.isValidRating(reviewData.rating)) {
      errors.rating = 'Please select a rating between 1 and 5 stars';
    }
    
    if (!validation.isValidComment(reviewData.comment)) {
      errors.comment = 'Please enter a review comment (10-500 characters)';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
};

export default validation; 