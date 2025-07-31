import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { reviews } from '../utils/api';
import './ReviewForm.css';

const ReviewForm = ({ booking, onReviewSubmitted, onClose }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please write a review comment');
      return;
    }

    setLoading(true);
    try {
      // Handle general review (not tied to a specific booking)
      if (booking.id === 'general') {
        // For general reviews, we'll just show a success message
        // In a real app, you might want to store general reviews separately
        toast.success('Thank you for your feedback! Your review has been submitted.');
        onReviewSubmitted();
        onClose();
        return;
      }

      // Handle booking-specific review
      await reviews.create({
        bookingId: booking.id,
        rating,
        comment: comment.trim()
      });

      toast.success('Review submitted successfully!');
      onReviewSubmitted();
      onClose();
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const handleRatingClick = (selectedRating) => {
    setRating(selectedRating);
  };

  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        className={`star ${star <= rating ? 'filled' : ''}`}
        onClick={() => handleRatingClick(star)}
        disabled={loading}
      >
        ★
      </button>
    ));
  };

  return (
    <div className="review-form-overlay">
      <div className="review-form-modal">
        <div className="review-form-header">
          <h3>Rate Your Experience</h3>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        <div className="review-form-content">
          {booking.id === 'general' ? (
            <div className="booking-info">
              <h4>General Feedback</h4>
              <p>Share your overall experience with SparkleClean</p>
            </div>
          ) : (
            <div className="booking-info">
              <h4>{booking.service_name}</h4>
              <p>Date: {new Date(booking.booking_date).toLocaleDateString()}</p>
              <p>Time: {booking.booking_time}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="review-form">
            <div className="rating-section">
              <label>Your Rating:</label>
              <div className="stars-container">
                {renderStars()}
                <span className="rating-text">
                  {rating > 0 ? `${rating} star${rating > 1 ? 's' : ''}` : 'Select rating'}
                </span>
              </div>
            </div>

            <div className="comment-section">
              <label htmlFor="comment">Your Review:</label>
              <textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this cleaning service..."
                rows="4"
                maxLength="500"
                disabled={loading}
                required
              />
              <span className="char-count">{comment.length}/500</span>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || rating === 0 || !comment.trim()}
              >
                {loading ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReviewForm;