import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookings as bookingsApi, reviews } from '../utils/api';
import ReviewForm from './ReviewForm';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [bookingReviews, setBookingReviews] = useState({});

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      // Fetch only the current user's bookings from backend
      const realBookings = await bookingsApi.getUserBookings();
      setBookings(realBookings);

      // Fetch reviews for completed bookings
      const reviewsData = {};
      for (const booking of realBookings) {
        if (booking.status === 'completed') {
          try {
            const review = await reviews.getByBooking(booking.id);
            if (review) {
              reviewsData[booking.id] = review;
            }
          } catch (error) {
            // Review doesn't exist yet
          }
        }
      }
      setBookingReviews(reviewsData);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (booking) => {
    // For now, show booking details in an alert
    // In a real app, this would navigate to a detailed view or open a modal
    const details = `
Booking Details:
- Service: ${booking.service_name}
- Date: ${new Date(booking.booking_date).toLocaleDateString()}
- Time: ${booking.booking_time || 'TBD'}
- Status: ${booking.status}
- Price: $${booking.price ? parseFloat(booking.price).toFixed(2) : 'TBD'}
- Address: ${booking.address || 'Not specified'}
${booking.special_instructions ? `- Special Instructions: ${booking.special_instructions}` : ''}
    `;
    alert(details);
  };

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        // Call the API to cancel the booking
        await bookingsApi.cancel(bookingId);
        // Refresh the bookings list
        fetchBookings();
        alert('Booking cancelled successfully!');
      } catch (error) {
        console.error('Error cancelling booking:', error);
        alert('Failed to cancel booking. Please try again.');
      }
    }
  };

  const handleReviewBooking = (booking) => {
    setSelectedBooking(booking);
    setShowReviewForm(true);
  };

  const handleReviewSubmitted = () => {
    fetchBookings(); // Refresh to show the new review
  };

  const handleGeneralReview = () => {
    // Create a dummy booking for general review
    const dummyBooking = {
      id: 'general',
      service_name: 'General Service',
      booking_date: new Date().toISOString().split('T')[0],
      booking_time: 'N/A'
    };
    setSelectedBooking(dummyBooking);
    setShowReviewForm(true);
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner">
          <div className="loading"></div>
        </div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <div className="container">
          <div className="dashboard-header">
            <div className="welcome-message">
              <h1>✨ Welcome back, {user?.name || 'User'}!</h1>
              <p>Manage your SparkleClean services and view your booking history</p>
            </div>
            <div className="user-avatar">
              <div className="avatar-circle">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="container">
          <div className="dashboard-grid">
            {/* Stats Cards */}
            <div className="stats-section">
              <h2>📊 Your Statistics</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">🏠</div>
                  <div className="stat-info">
                    <h3>{bookings.length}</h3>
                    <p>Total Bookings</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⭐</div>
                  <div className="stat-info">
                    <h3>
                      {Object.keys(bookingReviews).length > 0
                        ? (Object.values(bookingReviews).reduce((sum, review) => sum + review.rating, 0) / Object.values(bookingReviews).length).toFixed(1)
                        : 'N/A'
                      }
                    </h3>
                    <p>Average Rating</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-info">
                    <h3>${bookings.reduce((sum, booking) => sum + parseFloat(booking.price || 0), 0).toFixed(2)}</h3>
                    <p>Total Spent</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-info">
                    <h3>{bookings.filter(b => b.status === 'completed').length}</h3>
                    <p>Completed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bookings-section">
              <div className="section-header">
                <h2>📅 Recent Bookings</h2>
                <a href="/booking" className="btn btn-primary">Book New Service</a>
              </div>

              {bookings.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🧽</div>
                  <h3>No bookings yet</h3>
                  <p>Book your first cleaning service to get started!</p>
                  <a href="/services" className="btn btn-secondary">Browse Services</a>
                </div>
              ) : (
                <div className="bookings-list">
                  {bookings.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="booking-card">
                      <div className="booking-info">
                        <div className="booking-service">
                          <h3>{booking.service_name}</h3>
                          <p className="booking-date">
                            📅 {new Date(booking.booking_date).toLocaleDateString()}
                            {booking.booking_time && ` at ${booking.booking_time}`}
                          </p>
                          {booking.address && <p className="booking-address">📍 {booking.address}</p>}
                        </div>
                        <div className="booking-details">
                          <div className={`booking-status status-${booking.status}`}>
                            {booking.status}
                          </div>
                          <div className="booking-price">
                            ${booking.price ? parseFloat(booking.price).toFixed(2) : 'TBD'}
                          </div>
                        </div>
                      </div>
                      <div className="booking-actions">
                        <button
                          className="btn-link"
                          onClick={() => handleViewDetails(booking)}
                        >
                          View Details
                        </button>
                        {booking.status === 'pending' && (
                          <button
                            className="btn-link danger"
                            onClick={() => handleCancelBooking(booking.id)}
                          >
                            Cancel
                          </button>
                        )}
                        {booking.status === 'completed' && !bookingReviews[booking.id] && (
                          <button
                            className="btn-link primary"
                            onClick={() => handleReviewBooking(booking)}
                          >
                            Rate & Review
                          </button>
                        )}
                        {booking.status === 'completed' && bookingReviews[booking.id] && (
                          <div className="review-display">
                            <div className="stars">
                              {[1, 2, 3, 4, 5].map(star => (
                                <span key={star} className={`star ${star <= bookingReviews[booking.id].rating ? 'filled' : ''}`}>
                                  ★
                                </span>
                              ))}
                            </div>
                            <p className="review-comment">{bookingReviews[booking.id].comment}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-section">
              <h2>⚡ Quick Actions</h2>
              <div className="quick-actions-grid">
                <a href="/services" className="action-card">
                  <div className="action-icon">🏠</div>
                  <h3>Browse Services</h3>
                  <p>Explore our cleaning services</p>
                </a>
                <a href="/booking" className="action-card">
                  <div className="action-icon">📅</div>
                  <h3>Book Now</h3>
                  <p>Schedule a new cleaning</p>
                </a>
                <a href="/contact" className="action-card">
                  <div className="action-icon">💬</div>
                  <h3>Contact Us</h3>
                  <p>Get help or ask questions</p>
                </a>
                <div className="action-card" onClick={handleGeneralReview}>
                  <div className="action-icon">⭐</div>
                  <h3>Leave Review</h3>
                  <p>Rate your experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Form Modal */}
      {showReviewForm && selectedBooking && (
        <ReviewForm
          booking={selectedBooking}
          onReviewSubmitted={handleReviewSubmitted}
          onClose={() => {
            setShowReviewForm(false);
            setSelectedBooking(null);
          }}
        />
      )}
    </div>
  );
}

export default Dashboard;