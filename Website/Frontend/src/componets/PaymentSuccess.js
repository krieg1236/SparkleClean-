import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './PaymentSuccess.css';

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);
  const [service, setService] = useState(null);

  useEffect(() => {
    if (location.state?.payment && location.state?.booking && location.state?.service) {
      setPayment(location.state.payment);
      setBooking(location.state.booking);
      setService(location.state.service);
    } else {
      navigate('/dashboard');
    }
  }, [location.state, navigate]);

  const handleViewDashboard = () => {
    navigate('/dashboard');
  };

  const handleBookAnother = () => {
    navigate('/services');
  };

  const handleContactSupport = () => {
    navigate('/contact');
  };

  if (!booking || !payment || !service) {
    return (
      <div className="payment-success-page">
        <div className="container">
          <div className="loading">Loading confirmation details...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-success-page">
      <div className="container">
        <div className="success-container">
          <div className="success-header">
            <div className="success-icon">✅</div>
            <h1>Payment Successful!</h1>
            <p>Your booking has been confirmed and payment processed</p>
          </div>

          <div className="confirmation-details">
            <div className="confirmation-card">
              <h2>Booking Confirmation</h2>
              
              <div className="confirmation-number">
                <span>Confirmation #:</span>
                <strong>{booking.id.toString().padStart(6, '0')}</strong>
              </div>

              <div className="booking-details">
                <div className="detail-item">
                  <span className="detail-label">Service:</span>
                  <span className="detail-value">{service.name}</span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Date:</span>
                  <span className="detail-value">
                    {new Date(booking.booking_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Time:</span>
                  <span className="detail-value">
                    {new Date(`2000-01-01T${booking.booking_time}`).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                
                <div className="detail-item">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{service.duration} minutes</span>
                </div>
                
                {booking.address && (
                  <div className="detail-item">
                    <span className="detail-label">Address:</span>
                    <span className="detail-value">{booking.address}</span>
                  </div>
                )}
                
                <div className="detail-item">
                  <span className="detail-label">Amount Paid:</span>
                  <span className="detail-value amount">${parseFloat(payment.amount).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="next-steps-card">
              <h3>What Happens Next?</h3>
              <div className="steps-list">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Confirmation Email</h4>
                    <p>You'll receive a confirmation email with all booking details within the next few minutes.</p>
                  </div>
                </div>
                
                <div className="step-item">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Team Assignment</h4>
                    <p>Our cleaning team will be assigned to your booking and you'll receive their contact information.</p>
                  </div>
                </div>
                
                <div className="step-item">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Service Day</h4>
                    <p>Our professional team will arrive at your scheduled time to provide exceptional cleaning service.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="preparation-tips-card">
              <h3>Preparation Tips</h3>
              <ul>
                <li>Clear surfaces and floors for better access</li>
                <li>Secure valuable items and pets</li>
                <li>Provide parking information if needed</li>
                <li>Have someone available to let the team in</li>
                <li>Note any special areas that need attention</li>
              </ul>
            </div>
          </div>

          <div className="action-buttons">
            <button onClick={handleViewDashboard} className="btn btn-primary">
              View My Bookings
            </button>
            <button onClick={handleBookAnother} className="btn btn-outline">
              Book Another Service
            </button>
            <button onClick={handleContactSupport} className="btn btn-secondary">
              Contact Support
            </button>
          </div>

          <div className="support-info">
            <h3>Need Help?</h3>
            <p>Our customer support team is here to help with any questions or concerns.</p>
            <div className="contact-methods">
              <div className="contact-method">
                <span className="contact-icon">📧</span>
                <span>support@sparkleclean.com</span>
              </div>
              <div className="contact-method">
                <span className="contact-icon">📞</span>
                <span>1-800-SPARKLE</span>
              </div>
              <div className="contact-method">
                <span className="contact-icon">💬</span>
                <span>Live Chat Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess; 