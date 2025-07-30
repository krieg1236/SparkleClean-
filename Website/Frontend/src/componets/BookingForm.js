import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    serviceId: '',
    scheduledDate: '',
    scheduledTime: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    specialInstructions: ''
  });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);

    try {
      // Mock booking submission - simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create mock booking object
      const newBooking = {
        id: Date.now(),
        ...formData,
        userId: user.id,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Save to localStorage (simulate database storage)
      const existingBookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
      existingBookings.push(newBooking);
      localStorage.setItem('userBookings', JSON.stringify(existingBookings));

      // Show success message and redirect
      alert('🎉 Booking submitted successfully! We will contact you soon to confirm the details.');
      navigate('/dashboard');
    } catch (error) {
      console.error('Booking submission error:', error);
      alert('❌ Failed to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Book Your Cleaning Service</h1>
          <p>Schedule a professional cleaning service at your convenience</p>
        </div>

        <div className="booking-form-container">
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>Service Details</h3>
              <div className="form-group">
                <label className="form-label">Service Type</label>
                <select
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="">Select a service</option>
                  <option value="1">Regular House Cleaning - $89.99</option>
                  <option value="2">Deep Cleaning - $149.99</option>
                  <option value="3">Office Cleaning - $199.99</option>
                  <option value="4">Move-in/Move-out - $179.99</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    name="scheduledDate"
                    value={formData.scheduledDate}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Time</label>
                  <input
                    type="time"
                    name="scheduledTime"
                    value={formData.scheduledTime}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Address Information</h3>
              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">ZIP Code</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Additional Information</h3>
              <div className="form-group">
                <label className="form-label">Special Instructions</label>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  rows="4"
                  placeholder="Any special requests or instructions for our cleaning team..."
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              style={{ width: '100%' }}
            >
              {loading ? <div className="loading"></div> : 'Book Service'}
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        .booking-page {
          padding: 3rem 0;
          background: #f8fafc;
          min-height: 80vh;
        }

        .booking-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .booking-header h1 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #1e293b;
        }

        .booking-header p {
          font-size: 1.125rem;
          color: #64748b;
        }

        .booking-form-container {
          max-width: 600px;
          margin: 0 auto;
        }

        .booking-form {
          background: white;
          padding: 2.5rem;
          border-radius: 1rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }

        .form-section {
          margin-bottom: 2.5rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .form-section:last-of-type {
          border-bottom: none;
          margin-bottom: 2rem;
        }

        .form-section h3 {
          margin-bottom: 1.5rem;
          color: #1e293b;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-row .form-group {
          margin-bottom: 0;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: #374151;
          font-size: 0.875rem;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          color: #1f2937;
          background-color: #ffffff;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .form-input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-input:hover {
          border-color: #9ca3af;
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .form-input::placeholder {
          color: #9ca3af;
        }

        select.form-input {
          cursor: pointer;
        }

        .btn {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          cursor: pointer;
          font-size: 1rem;
        }

        .btn-primary {
          background: #2563eb;
          color: white;
          border-color: #2563eb;
        }

        .btn-primary:hover:not(:disabled) {
          background: #1d4ed8;
          border-color: #1d4ed8;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .btn-lg {
          padding: 1rem 2rem;
          font-size: 1.125rem;
        }

        .loading {
          width: 20px;
          height: 20px;
          border: 2px solid #ffffff;
          border-top: 2px solid transparent;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .booking-page {
            padding: 2rem 0;
          }

          .booking-header h1 {
            font-size: 2rem;
          }

          .booking-form {
            padding: 1.5rem;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .form-row .form-group {
            margin-bottom: 1.5rem;
          }

          .form-row .form-group:last-child {
            margin-bottom: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default BookingForm;