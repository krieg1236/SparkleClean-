import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { services, payments } from '../utils/api';
import './Payment.css';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [booking, setBooking] = useState(null);
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    email: user?.email || ''
  });

  // Load booking from location.state or localStorage
  useEffect(() => {
    // Existing booking/service loading logic
    let bookingData = location.state?.booking;
    if (bookingData) {
      setBooking(bookingData);
      localStorage.setItem('pendingBooking', JSON.stringify(bookingData));
      fetchServiceDetails(bookingData.service_id);
    } else {
      // Try to load from localStorage
      const stored = localStorage.getItem('pendingBooking');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setBooking(parsed);
          fetchServiceDetails(parsed.service_id);
        } catch (e) {
          localStorage.removeItem('pendingBooking');
          navigate('/booking');
        }
      } else {
        navigate('/booking');
      }
    }
    // Auto-fill payment form with test data after booking/service is loaded
    setTimeout(() => {
      console.log('[Payment] Auto-filling payment form with test data');
      setFormData({
        cardNumber: '4242 4242 4242 4242',
        expiryDate: '12/30',
        cvv: '123',
        cardholderName: 'Test User',
        email: user?.email || 'test@example.com'
      });
    }, 500);
    // eslint-disable-next-line
  }, [location.state, navigate]);

  useEffect(() => {
    // Auto-submit the form when all fields are filled and booking/service are loaded
    if (
      formData.cardNumber &&
      formData.expiryDate &&
      formData.cvv &&
      formData.cardholderName &&
      formData.email &&
      booking &&
      service
    ) {
      // Wait a moment for the form to update, then submit
      setTimeout(() => {
        console.log('[Payment] Auto-submitting payment form with data:', formData, booking, service);
        const form = document.querySelector('.payment-form');
        if (form) {
          form.addEventListener('submit', (e) => {
            console.log('[Payment] Form submit event triggered');
          }, { once: true });
          form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        } else {
          console.log('[Payment] Payment form not found in DOM');
        }
      }, 1000);
    }
  }, [formData, booking, service]);

  const fetchServiceDetails = async (serviceId) => {
    try {
      const serviceData = await services.getById(serviceId);
      setService(serviceData);
    } catch (error) {
      console.error('Error fetching service details:', error);
      toast.error('Failed to load service details');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      const formatted = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      setFormData({ ...formData, [name]: formatted });
    }
    // Format expiry date
    else if (name === 'expiryDate') {
      const formatted = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      setFormData({ ...formData, [name]: formatted });
    }
    // Format CVV (numbers only)
    else if (name === 'cvv') {
      const formatted = value.replace(/\D/g, '').slice(0, 4);
      setFormData({ ...formData, [name]: formatted });
    }
    else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    if (!formData.cardNumber.replace(/\s/g, '').match(/^\d{16}$/)) {
      toast.error('Please enter a valid 16-digit card number');
      return false;
    }
    if (!formData.expiryDate.match(/^\d{2}\/\d{2}$/)) {
      toast.error('Please enter a valid expiry date (MM/YY)');
      return false;
    }
    if (!formData.cvv.match(/^\d{3,4}$/)) {
      toast.error('Please enter a valid CVV');
      return false;
    }
    if (!formData.cardholderName.trim()) {
      toast.error('Please enter the cardholder name');
      return false;
    }
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error('Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('[Payment] handleSubmit called with formData:', formData, 'booking:', booking, 'service:', service);
    if (!validateForm()) {
      console.log('[Payment] Validation failed');
      return;
    }
    setLoading(true);
    try {
      const paymentData = {
        booking_id: booking.id,
        amount: parseFloat(service.price),
        payment_method: paymentMethod,
        cardholderName: formData.cardholderName,
        cardNumber: formData.cardNumber,
        cvv: formData.cvv,
        expiryDate: formData.expiryDate,
        email: formData.email
      };
      console.log('[Payment] Sending paymentData to API:', paymentData);
      const response = await payments.create(paymentData);
      console.log('[Payment] Payment API response:', response);
      toast.success('Payment processed successfully!');
      // Clear booking from localStorage after payment
      localStorage.removeItem('pendingBooking');
      navigate('/payment-success', { 
        state: { 
          payment: response,
          booking: booking,
          service: service
        } 
      });
    } catch (error) {
      console.error('[Payment] Error processing payment:', error);
      toast.error(error.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Add a manual payment trigger for debugging
  const handleForcePayment = async () => {
    if (!booking || !service) {
      console.log('[Payment] No booking or service loaded for force payment');
      toast.error('No booking or service loaded');
      return;
    }
    const paymentData = {
      booking_id: booking.id,
      amount: parseFloat(service.price),
      payment_method: 'card',
      cardholderName: 'Test User',
      cardNumber: '4242 4242 4242 4242',
      cvv: '123',
      expiryDate: '12/30',
      email: user?.email || 'test@example.com'
    };
    console.log('[Payment] [FORCE] Sending paymentData to API:', paymentData);
    try {
      const response = await payments.create(paymentData);
      console.log('[Payment] [FORCE] Payment API response:', response);
      toast.success('Force payment processed successfully!');
      localStorage.removeItem('pendingBooking');
      navigate('/payment-success', { 
        state: { 
          payment: response,
          booking: booking,
          service: service
        } 
      });
    } catch (error) {
      console.error('[Payment] [FORCE] Error processing payment:', error);
      toast.error(error.response?.data?.message || 'Force payment failed.');
    }
  };

  if (!booking || !service) {
    return (
      <div className="payment-page">
        <div className="container">
          <div className="loading">Loading payment details...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="container">
        <div className="payment-header">
          <h1>Complete Your Payment</h1>
          <p>Secure payment for your cleaning service</p>
        </div>
        <button onClick={handleForcePayment} className="btn btn-warning" style={{marginBottom: '1rem'}}>Force Payment Test</button>

        <div className="payment-container">
          <div className="payment-form-section">
            <div className="payment-form-card">
              <h2>Payment Information</h2>
              
              <div className="payment-method-selector">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="payment-method-label">
                    <span className="payment-icon">💳</span>
                    Credit/Debit Card
                  </span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span className="payment-method-label">
                    <span className="payment-icon">📱</span>
                    PayPal
                  </span>
                </label>
              </div>

              <form onSubmit={handleSubmit} className="payment-form">
                <div className="form-group">
                  <label htmlFor="cardholderName">Cardholder Name *</label>
                  <input
                    type="text"
                    id="cardholderName"
                    name="cardholderName"
                    value={formData.cardholderName}
                    onChange={handleInputChange}
                    placeholder="Name on card"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date *</label>
                    <input
                      type="text"
                      id="expiryDate"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvv">CVV *</label>
                    <input
                      type="text"
                      id="cvv"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      maxLength="4"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email for Receipt *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="security-notice">
                  <div className="security-icon">🔒</div>
                  <div>
                    <strong>Secure Payment</strong>
                    <p>Your payment information is encrypted and secure</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-pay"
                  disabled={loading}
                >
                  {loading ? 'Processing Payment...' : `Pay $${parseFloat(service.price).toFixed(2)}`}
                </button>
              </form>
            </div>
          </div>

          <div className="booking-summary-section">
            <div className="booking-summary-card">
              <h2>Booking Summary</h2>
              
              <div className="summary-item">
                <span className="summary-label">Service:</span>
                <span className="summary-value">{service.name}</span>
              </div>
              
              <div className="summary-item">
                <span className="summary-label">Date:</span>
                <span className="summary-value">
                  {new Date(booking.booking_date).toLocaleDateString()}
                </span>
              </div>
              
              <div className="summary-item">
                <span className="summary-label">Time:</span>
                <span className="summary-value">
                  {new Date(`2000-01-01T${booking.booking_time}`).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              <div className="summary-item">
                <span className="summary-label">Duration:</span>
                <span className="summary-value">{service.duration} minutes</span>
              </div>
              
              {booking.address && (
                <div className="summary-item">
                  <span className="summary-label">Address:</span>
                  <span className="summary-value">{booking.address}</span>
                </div>
              )}
              
              <div className="price-breakdown">
                <div className="price-item">
                  <span>Service Cost:</span>
                  <span>${parseFloat(service.price).toFixed(2)}</span>
                </div>
                <div className="price-item total">
                  <span>Total:</span>
                  <span>${parseFloat(service.price).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="cancellation-policy">
              <h3>Cancellation Policy</h3>
              <ul>
                <li>Free cancellation up to 24 hours before service</li>
                <li>50% refund for cancellations within 24 hours</li>
                <li>No refund for same-day cancellations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment; 