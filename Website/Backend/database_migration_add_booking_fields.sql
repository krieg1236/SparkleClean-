-- Add new fields to bookings table
ALTER TABLE bookings
ADD address TEXT;
ALTER TABLE bookings
ADD special_instructions TEXT;
ALTER TABLE bookings
ADD contact_phone VARCHAR(20);

-- Add new fields to payments table
ALTER TABLE payments
ADD cardholder_name VARCHAR(255);
ALTER TABLE payments
ADD email VARCHAR(255);