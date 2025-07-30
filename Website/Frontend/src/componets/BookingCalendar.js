import React, { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { bookings, services } from '../utils/api';
// import { useAuth } from '../context/AuthContext';
import './BookingCalendar.css';

const BookingCalendar = () => {
  // const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [bookingsList, setBookingsList] = useState([]);
  const [servicesList, setServicesList] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' or 'list'

  const fetchBookings = useCallback(async () => {
    try {
      // Get only the current user's bookings
      const response = await bookings.getUserBookings();
      setBookingsList(response);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    }
  }, [bookings]);

  const fetchServices = useCallback(async () => {
    try {
      const servicesData = await services.getAll();
      setServicesList(servicesData);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
    fetchServices();
  }, [currentDate, fetchBookings, fetchServices]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const getBookingsForDate = (date) => {
    if (!date) return [];
    const dateStr = date.toISOString().split('T')[0];
    return bookingsList.filter(booking => booking.booking_date === dateStr);
  };

  const getTimeSlots = () => {
    return [
      '08:00', '09:00', '10:00', '11:00', '12:00',
      '13:00', '14:00', '15:00', '16:00', '17:00'
    ];
  };

  const isTimeSlotAvailable = (date, time) => {
    const dateStr = date.toISOString().split('T')[0];
    return !bookingsList.some(booking =>
      booking.booking_date === dateStr &&
      booking.booking_time === time &&
      booking.status !== 'cancelled'
    );
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setShowBookingForm(true);
  };

  const handleCreateBooking = async (e) => {
    e.preventDefault();

    if (!selectedService || !selectedTime) {
      toast.error('Please select a service and time');
      return;
    }

    setLoading(true);
    try {
      const bookingData = {
        service_id: selectedService,
        booking_date: selectedDate.toISOString().split('T')[0],
        booking_time: selectedTime,
        address: '',
        special_instructions: '',
        contact_phone: ''
      };

      await bookings.create(bookingData);
      toast.success('Booking created successfully!');
      setShowBookingForm(false);
      fetchBookings();
      setSelectedService('');
      setSelectedTime('');
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error(error.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'green';
      case 'pending': return 'orange';
      case 'completed': return 'blue';
      case 'cancelled': return 'red';
      default: return 'gray';
    }
  };

  const days = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="booking-calendar">
      <div className="calendar-header">
        <h2>Booking Calendar</h2>
        <div className="calendar-controls">
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))}
            className="btn btn-secondary"
          >
            ← Previous
          </button>
          <span className="current-month">{monthName}</span>
          <button
            onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))}
            className="btn btn-secondary"
          >
            Next →
          </button>
          <button
            onClick={() => setViewMode(viewMode === 'calendar' ? 'list' : 'calendar')}
            className="btn btn-primary"
          >
            {viewMode === 'calendar' ? 'List View' : 'Calendar View'}
          </button>
        </div>
      </div>

      {viewMode === 'calendar' ? (
        <div className="calendar-grid">
          <div className="calendar-weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="weekday">{day}</div>
            ))}
          </div>
          <div className="calendar-days">
            {days.map((day, index) => {
              const dayBookings = getBookingsForDate(day);
              const isToday = day && day.toDateString() === new Date().toDateString();
              const isSelected = selectedDate && day && day.toDateString() === selectedDate.toDateString();

              return (
                <div
                  key={index}
                  className={`calendar-day ${!day ? 'empty' : ''} ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}`}
                  onClick={() => day && handleDateClick(day)}
                >
                  {day && (
                    <>
                      <div className="day-number">{day.getDate()}</div>
                      {dayBookings.length > 0 && (
                        <div className="booking-indicators">
                          {dayBookings.slice(0, 3).map((booking, idx) => (
                            <div
                              key={idx}
                              className={`booking-dot ${getStatusColor(booking.status)}`}
                              title={`${booking.service_name} - ${booking.booking_time}`}
                            />
                          ))}
                          {dayBookings.length > 3 && (
                            <div className="more-bookings">+{dayBookings.length - 3}</div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bookings-list">
          <h3>Your Bookings</h3>
          <div className="bookings-grid">
            {bookingsList.length > 0 ? (
              bookingsList.map(booking => (
                <div key={booking.id} className={`booking-card ${getStatusColor(booking.status)}`}>
                  <div className="booking-header">
                    <h4>{booking.service_name}</h4>
                    <span className={`status ${getStatusColor(booking.status)}`}>
                      {booking.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="booking-details">
                    <p><strong>Date:</strong> {new Date(booking.booking_date).toLocaleDateString()}</p>
                    <p><strong>Time:</strong> {booking.booking_time}</p>
                    {booking.address && <p><strong>Address:</strong> {booking.address}</p>}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📅</div>
                <h3>No bookings found</h3>
                <p>You haven't made any bookings yet. Click on a date to create your first booking!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {showBookingForm && selectedDate && (
        <div className="booking-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Book Service for {formatDate(selectedDate)}</h3>
              <button
                onClick={() => setShowBookingForm(false)}
                className="close-btn"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateBooking} className="booking-form">
              <div className="form-group">
                <label>Service</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  required
                >
                  <option value="">Select a service...</option>
                  {servicesList.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} - ${parseFloat(service.price).toFixed(2)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Time Slot</label>
                <div className="time-slots">
                  {getTimeSlots().map(time => (
                    <button
                      key={time}
                      type="button"
                      className={`time-slot ${isTimeSlotAvailable(selectedDate, time) ? 'available' : 'unavailable'} ${selectedTime === time ? 'selected' : ''}`}
                      onClick={() => isTimeSlotAvailable(selectedDate, time) && setSelectedTime(time)}
                      disabled={!isTimeSlotAvailable(selectedDate, time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading || !selectedService || !selectedTime}
                >
                  {loading ? 'Creating...' : 'Create Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingCalendar;