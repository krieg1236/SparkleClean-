-- Add reviews table to existing database
USE sparkleclean;

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    user_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Add indexes
CREATE INDEX idx_reviews_booking_id ON reviews(booking_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);

-- Insert sample reviews
INSERT INTO reviews (booking_id, user_id, rating, comment) VALUES
(1, 2, 5, 'Excellent service! The team was professional and thorough. My house looks amazing!'),
(2, 2, 4, 'Great office cleaning service. Very reliable and efficient.'),
(3, 3, 5, 'Outstanding deep cleaning service. Exceeded my expectations!'),
(4, 3, 4, 'Good window cleaning service. All windows are crystal clear now.'); 