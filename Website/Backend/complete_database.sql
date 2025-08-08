-- =====================================================
-- SparkleClean Website - Complete Database Schema
-- =====================================================

-- Create database
CREATE DATABASE IF NOT EXISTS sparkleclean;
USE sparkleclean;

-- =====================================================
-- 1. USERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50),
    password VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 2. SERVICES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    duration INT NOT NULL, -- Duration in minutes
    category VARCHAR(100),
    icon VARCHAR(50),
    icon_color VARCHAR(50),
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 3. BOOKINGS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    service_id INT NOT NULL,
    booking_date DATE NOT NULL,
    booking_time TIME NOT NULL,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
    address TEXT,
    special_instructions TEXT,
    contact_phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
);

-- =====================================================
-- 4. PAYMENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    cardholder_name VARCHAR(255),
    email VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- =====================================================
-- 5. REVIEWS TABLE
-- =====================================================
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

-- =====================================================
-- SAMPLE DATA
-- =====================================================

-- Insert sample admin user (password: admin123)
INSERT INTO users (first_name, last_name, name, email, phone, password, is_admin) VALUES
('Admin', 'User', 'Admin User', 'admin@sparkleclean.com', '555-0001', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', TRUE);

-- Insert sample regular user (password: user123)
INSERT INTO users (first_name, last_name, name, email, phone, password, is_admin) VALUES
('John', 'Doe', 'John Doe', 'john.doe@example.com', '555-1234', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', FALSE),
('Jane', 'Smith', 'Jane Smith', 'jane.smith@example.com', '555-5678', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', FALSE);

-- Insert sample services
INSERT INTO services (name, description, price, duration, category, icon, icon_color, image) VALUES
('Residential Cleaning', 'Complete home cleaning including dusting, vacuuming, mopping, and bathroom sanitization.', 89.99, 120, 'Residential', 'home', 'blue', '/images/vacuum-cleaning.jpg'),
('Deep Cleaning', 'Intensive cleaning service including baseboards, inside appliances, and detailed scrubbing.', 149.99, 240, 'Residential', 'broom', 'green', '/images/sanitization.jpg'),
('Commercial Cleaning', 'Professional office cleaning including desks, common areas, and restroom maintenance.', 199.99, 180, 'Commercial', 'building', 'purple', '/images/team-supplies.jpg'),
('Window Cleaning', 'Professional window cleaning service for both residential and commercial properties.', 79.99, 90, 'Specialty', 'window', 'cyan', '/images/window-cleaning.jpg'),
('Sanitization Service', 'Deep sanitization using hospital-grade disinfectants for high-touch areas.', 129.99, 150, 'Specialty', 'shield', 'red', '/images/sanitization.jpg');

-- Insert sample bookings
INSERT INTO bookings (user_id, service_id, booking_date, booking_time, status, address, special_instructions, contact_phone) VALUES
(2, 1, '2024-01-15', '09:00:00', 'completed', '123 Main St, City, State 12345', 'Please focus on kitchen and bathrooms', '555-1234'),
(2, 3, '2024-01-20', '14:00:00', 'confirmed', '456 Business Ave, City, State 12345', 'Office cleaning - 2nd floor', '555-1234'),
(3, 2, '2024-01-18', '10:00:00', 'pending', '789 Oak Dr, City, State 12345', 'Deep clean needed for move-out', '555-5678'),
(3, 4, '2024-01-25', '11:00:00', 'pending', '321 Pine St, City, State 12345', 'All windows, inside and out', '555-5678');

-- Insert sample payments
INSERT INTO payments (booking_id, amount, payment_method, status, transaction_id, cardholder_name, email) VALUES
(1, 89.99, 'credit_card', 'completed', 'TXN_001_20240115', 'John Doe', 'john.doe@example.com'),
(2, 199.99, 'credit_card', 'completed', 'TXN_002_20240120', 'John Doe', 'john.doe@example.com'),
(3, 149.99, 'credit_card', 'pending', 'TXN_003_20240118', 'Jane Smith', 'jane.smith@example.com'),
(4, 79.99, 'credit_card', 'pending', 'TXN_004_20240125', 'Jane Smith', 'jane.smith@example.com');

-- Insert sample reviews
INSERT INTO reviews (booking_id, user_id, rating, comment) VALUES
(1, 2, 5, 'Excellent service! The team was professional and thorough. My house looks amazing!'),
(2, 2, 4, 'Great office cleaning service. Very reliable and efficient.'),
(3, 3, 5, 'Outstanding deep cleaning service. Exceeded my expectations!'),
(4, 3, 4, 'Good window cleaning service. All windows are crystal clear now.');

-- =====================================================
-- INDEXES FOR BETTER PERFORMANCE
-- =====================================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_services_category ON services(category);
CREATE INDEX idx_reviews_booking_id ON reviews(booking_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- View for booking details with user and service info
CREATE VIEW booking_details AS
SELECT 
    b.id,
    b.booking_date,
    b.booking_time,
    b.status,
    b.address,
    b.special_instructions,
    b.contact_phone,
    b.created_at,
    u.name as user_name,
    u.email as user_email,
    u.phone as user_phone,
    s.name as service_name,
    s.price as service_price,
    s.duration as service_duration
FROM bookings b
JOIN users u ON b.user_id = u.id
JOIN services s ON b.service_id = s.id;

-- View for payment details with booking info
CREATE VIEW payment_details AS
SELECT 
    p.id,
    p.amount,
    p.payment_method,
    p.status,
    p.transaction_id,
    p.cardholder_name,
    p.email,
    p.created_at,
    b.booking_date,
    b.booking_time,
    u.name as user_name,
    s.name as service_name
FROM payments p
JOIN bookings b ON p.booking_id = b.id
JOIN users u ON b.user_id = u.id
JOIN services s ON b.service_id = s.id;

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

-- Procedure to get user's booking history
DELIMITER //
CREATE PROCEDURE GetUserBookings(IN user_id INT)
BEGIN
    SELECT 
        b.id,
        b.booking_date,
        b.booking_time,
        b.status,
        s.name as service_name,
        s.price,
        p.status as payment_status
    FROM bookings b
    JOIN services s ON b.service_id = s.id
    LEFT JOIN payments p ON b.id = p.booking_id
    WHERE b.user_id = user_id
    ORDER BY b.created_at DESC;
END //
DELIMITER ;

-- Procedure to get admin dashboard statistics
DELIMITER //
CREATE PROCEDURE GetAdminStats()
BEGIN
    SELECT 
        COUNT(*) as total_bookings,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_bookings,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_bookings,
        SUM(CASE WHEN p.status = 'completed' THEN p.amount ELSE 0 END) as total_revenue
    FROM bookings b
    LEFT JOIN payments p ON b.id = p.booking_id;
END //
DELIMITER ;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger to update booking status when payment is completed
DELIMITER //
CREATE TRIGGER payment_status_update
AFTER UPDATE ON payments
FOR EACH ROW
BEGIN
    IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
        UPDATE bookings 
        SET status = 'confirmed' 
        WHERE id = NEW.booking_id AND status = 'pending';
    END IF;
END //
DELIMITER ;

-- =====================================================
-- COMMENTS AND DOCUMENTATION
-- =====================================================

/*
SparkleClean Database Schema

This database supports a cleaning service booking website with the following features:
- User registration and authentication
- Service catalog with pricing
- Booking management
- Payment processing
- Admin dashboard

Key Features:
1. User Management: Registration, login, admin roles
2. Service Catalog: Various cleaning services with pricing
3. Booking System: Date/time booking with status tracking
4. Payment Processing: Credit card payments with transaction tracking
5. Admin Dashboard: Statistics and booking management

Security Features:
- Password hashing (bcrypt)
- JWT authentication
- Foreign key constraints
- Input validation

Performance Features:
- Indexes on frequently queried columns
- Views for common queries
- Stored procedures for complex operations
- Triggers for data consistency
*/ 