import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { bookings } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './RealTimeTracking.css';

const RealTimeTracking = () => {
  const { user } = useAuth();
  const [activeBookings, setActiveBookings] = useState([]);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  useEffect(() => {
    fetchBookings();
    // Set up real-time updates every 30 seconds
    const interval = setInterval(fetchBookings, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      // Get bookings based on user role
      let response;
      if (user?.isAdmin) {
        // Admins see all bookings
        response = await bookings.getAll();
      } else {
        // Regular users see only their bookings
        response = await bookings.getUserBookings();
      }
      
      // Filter bookings based on status
      const active = response.filter(booking => 
        ['confirmed', 'in_progress', 'pending'].includes(booking.status)
      );
      const completed = response.filter(booking => 
        ['completed', 'cancelled'].includes(booking.status)
      );
      
      setActiveBookings(active);
      setCompletedBookings(completed);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'confirmed':
        return '✅';
      case 'in_progress':
        return '🔄';
      case 'completed':
        return '🎉';
      case 'cancelled':
        return '❌';
      default:
        return '📋';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'orange';
      case 'confirmed':
        return 'blue';
      case 'in_progress':
        return 'green';
      case 'completed':
        return 'purple';
      case 'cancelled':
        return 'red';
      default:
        return 'gray';
    }
  };

  const getProgressPercentage = (status) => {
    switch (status) {
      case 'pending':
        return 25;
      case 'confirmed':
        return 50;
      case 'in_progress':
        return 75;
      case 'completed':
        return 100;
      case 'cancelled':
        return 0;
      default:
        return 0;
    }
  };

  const getTimeUntilBooking = (bookingDate, bookingTime) => {
    const now = new Date();
    const bookingDateTime = new Date(`${bookingDate}T${bookingTime}`);
    const diff = bookingDateTime - now;
    
    if (diff < 0) {
      return 'Started';
    }
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m until start`;
    } else if (minutes > 0) {
      return `${minutes}m until start`;
    } else {
      return 'Starting now';
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await bookings.updateStatus(bookingId, newStatus);
      toast.success(`Booking status updated to ${newStatus}`);
      fetchBookings();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update booking status');
    }
  };

  const handleBookingClick = (booking) => {
    setSelectedBooking(booking);
    setShowDetails(true);
  };

  const filteredBookings = () => {
    switch (filter) {
      case 'active':
        return activeBookings;
      case 'completed':
        return completedBookings;
      default:
        return [...activeBookings, ...completedBookings];
    }
  };

  const renderBookingCard = (booking) => {
    const progress = getProgressPercentage(booking.status);
    const timeUntil = getTimeUntilBooking(booking.booking_date, booking.booking_time);
    
    return (
      <div 
        key={booking.id} 
        className={`tracking-card ${getStatusColor(booking.status)}`}
        onClick={() => handleBookingClick(booking)}
      >
        <div className="card-header">
          <div className="status-icon">
            {getStatusIcon(booking.status)}
          </div>
          <div className="booking-info">
            <h4>{booking.service_name}</h4>
            <p className="customer-name">{booking.user_name}</p>
          </div>
          <div className="status-badge">
            {booking.status.replace('_', ' ')}
          </div>
        </div>
        
        <div className="card-body">
          <div className="booking-details">
            <p><strong>Date:</strong> {new Date(booking.booking_date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> {booking.booking_time}</p>
            {booking.address && <p><strong>Address:</strong> {booking.address}</p>}
            <p className="time-until">{timeUntil}</p>
          </div>
          
          <div className="progress-section">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="progress-text">{progress}% Complete</span>
          </div>
        </div>
        
        {/* Only show action buttons for admin users */}
        {user?.isAdmin && booking.status === 'confirmed' && (
          <div className="action-buttons">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleStatusUpdate(booking.id, 'in_progress');
              }}
              className="btn btn-primary btn-sm"
            >
              Start Cleaning
            </button>
          </div>
        )}
        
        {user?.isAdmin && booking.status === 'in_progress' && (
          <div className="action-buttons">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleStatusUpdate(booking.id, 'completed');
              }}
              className="btn btn-success btn-sm"
            >
              Mark Complete
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="real-time-tracking">
      <div className="tracking-header">
        <h2>Real-Time Cleaning Tracking</h2>
        {!user?.isAdmin && (
          <p className="tracking-subtitle">
            Track the status of your cleaning appointments in real-time
          </p>
        )}
        {user?.isAdmin && (
          <p className="tracking-subtitle">
            Manage and update cleaning appointment statuses
          </p>
        )}
        <div className="tracking-stats">
          <div className="stat">
            <span className="stat-number">{activeBookings.length}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat">
            <span className="stat-number">{completedBookings.length}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat">
            <span className="stat-number">{filteredBookings().length}</span>
            <span className="stat-label">Total</span>
          </div>
        </div>
      </div>

      <div className="filter-controls">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Bookings
        </button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active Only
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading bookings...</p>
        </div>
      ) : (
        <div className="tracking-grid">
          {filteredBookings().length > 0 ? (
            filteredBookings().map(renderBookingCard)
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No bookings found</h3>
              <p>
                {user?.isAdmin 
                  ? "No bookings are currently being tracked. Bookings will appear here once customers make reservations."
                  : "You haven't made any bookings yet. Go to the booking page to schedule your first cleaning service!"
                }
              </p>
            </div>
          )}
        </div>
      )}

      {/* Booking Details Modal */}
      {showDetails && selectedBooking && (
        <div className="tracking-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Booking Details</h3>
              <button 
                onClick={() => setShowDetails(false)}
                className="close-btn"
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <div className="detail-section">
                <h4>Service Information</h4>
                <p><strong>Service:</strong> {selectedBooking.service_name}</p>
                <p><strong>Price:</strong> ${parseFloat(selectedBooking.price).toFixed(2)}</p>
                <p><strong>Duration:</strong> {selectedBooking.duration} minutes</p>
              </div>
              
              <div className="detail-section">
                <h4>Booking Details</h4>
                <p><strong>Date:</strong> {new Date(selectedBooking.booking_date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> {selectedBooking.booking_time}</p>
                <p><strong>Status:</strong> 
                  <span className={`status-badge ${getStatusColor(selectedBooking.status)}`}>
                    {selectedBooking.status.replace('_', ' ')}
                  </span>
                </p>
              </div>
              
              <div className="detail-section">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> {selectedBooking.user_name}</p>
                <p><strong>Email:</strong> {selectedBooking.email}</p>
                {selectedBooking.contact_phone && (
                  <p><strong>Phone:</strong> {selectedBooking.contact_phone}</p>
                )}
              </div>
              
              {selectedBooking.address && (
                <div className="detail-section">
                  <h4>Service Location</h4>
                  <p><strong>Address:</strong> {selectedBooking.address}</p>
                </div>
              )}
              
              {selectedBooking.special_instructions && (
                <div className="detail-section">
                  <h4>Special Instructions</h4>
                  <p>{selectedBooking.special_instructions}</p>
                </div>
              )}
              
              <div className="detail-section">
                <h4>Progress</h4>
                <div className="progress-section">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${getProgressPercentage(selectedBooking.status)}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">
                    {getProgressPercentage(selectedBooking.status)}% Complete
                  </span>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                onClick={() => setShowDetails(false)}
                className="btn btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealTimeTracking; 