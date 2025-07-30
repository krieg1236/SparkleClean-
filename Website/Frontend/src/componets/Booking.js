import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { services, bookings } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './Booking.css';

const Booking = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [servicesList, setServicesList] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    address: '',
    specialInstructions: '',
    contactPhone: ''
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const servicesData = await services.getAll();
      setServicesList(servicesData);
    } catch (error) {
      console.error('Error fetching services:', error);
      toast.error('Failed to load services');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error('Please log in to book a service');
      navigate('/login');
      return;
    }

    if (!selectedService || !bookingDate || !bookingTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    console.log('Submitting booking with data:', {
      service_id: selectedService,
      booking_date: bookingDate,
      booking_time: bookingTime,
      address: formData.address,
      special_instructions: formData.specialInstructions,
      contact_phone: formData.contactPhone
    });

    setLoading(true);
    try {
      const bookingData = {
        service_id: selectedService,
        booking_date: bookingDate,
        booking_time: bookingTime,
        address: formData.address,
        special_instructions: formData.specialInstructions,
        contact_phone: formData.contactPhone
      };

      console.log('Calling bookings.create with:', bookingData);
      const response = await bookings.create(bookingData);
      console.log('Booking created successfully:', response);

      toast.success('Booking created successfully!');
      console.log('Navigating to payment page...');
      navigate('/payment', { state: { booking: response } });
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error(error.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  // Check if user is logged in
  if (!user) {
    return (
      <div className="booking-page">
        <div className="container">
          <div className="auth-required">
            <h2>Authentication Required</h2>
            <p>Please log in to book a cleaning service.</p>
            <button onClick={() => navigate('/login')} className="btn btn-primary">
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Book Your Cleaning Service</h1>
          <p>Choose your service and schedule your cleaning appointment</p>
        </div>

        <div className="booking-form-container">
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-section">
              <h3>Service Selection</h3>
              <div className="form-group">
                <label htmlFor="service">Select Service *</label>
                <select
                  id="service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  required
                >
                  <option value="">Choose a service...</option>
                  {servicesList.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} - ${parseFloat(service.price).toFixed(2)} ({service.duration} minutes)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-section">
              <h3>Schedule</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Preferred Date *</label>
                  <input
                    type="date"
                    id="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    min={today}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Preferred Time *</label>
                  <select
                    id="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    required
                  >
                    <option value="">Select time...</option>
                    <option value="08:00">8:00 AM</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="16:00">4:00 PM</option>
                    <option value="17:00">5:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Location & Contact</h3>
              <div className="form-group">
                <label htmlFor="address">Service Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter the address where cleaning service is needed"
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label htmlFor="contactPhone">Contact Phone</label>
                <input
                  type="tel"
                  id="contactPhone"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleInputChange}
                  placeholder="Phone number for contact during service"
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Special Instructions</h3>
              <div className="form-group">
                <label htmlFor="specialInstructions">Additional Notes</label>
                <textarea
                  id="specialInstructions"
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  placeholder="Any special instructions or requirements for the cleaning service"
                  rows="4"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="btn btn-outline"
              >
                Back to Services
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Creating Booking...' : 'Continue to Payment'}
              </button>
            </div>
          </form>

          <div className="booking-info">
            <h3>Booking Information</h3>
            <div className="info-card">
              <h4>What to Expect</h4>
              <ul>
                <li>Confirmation email within 24 hours</li>
                <li>Professional cleaning team arrives on time</li>
                <li>Quality guarantee on all services</li>
                <li>Easy rescheduling if needed</li>
              </ul>
            </div>
            <div className="info-card">
              <h4>Preparation Tips</h4>
              <ul>
                <li>Clear surfaces for better access</li>
                <li>Secure valuable items</li>
                <li>Provide parking information if needed</li>
                <li>Have payment ready</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;