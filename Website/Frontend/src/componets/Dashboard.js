import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookings as bookingsApi } from '../utils/api';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      // Fetch real bookings from backend
      const realBookings = await bookingsApi.getAll();
      setBookings(realBookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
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
                    <h3>4.2</h3>
                    <p>Average Rating</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-info">
                    <h3>${bookings.reduce((sum, booking) => sum + (booking.price || 0), 0)}</h3>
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
                <a href="/book" className="btn btn-primary">Book New Service</a>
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
                            ${booking.price || 'TBD'}
                          </div>
                        </div>
                      </div>
                      <div className="booking-actions">
                        <button className="btn-link">View Details</button>
                        {booking.status === 'pending' && (
                          <button className="btn-link danger">Cancel</button>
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
                <a href="/book" className="action-card">
                  <div className="action-icon">📅</div>
                  <h3>Book Now</h3>
                  <p>Schedule a new cleaning</p>
                </a>
                <a href="/contact" className="action-card">
                  <div className="action-icon">💬</div>
                  <h3>Contact Us</h3>
                  <p>Get help or ask questions</p>
                </a>
                <div className="action-card">
                  <div className="action-icon">⭐</div>
                  <h3>Leave Review</h3>
                  <p>Rate your experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;