-- Add new fields to bookings table
ALTER TABLE bookings
ADD COLUMN address TEXT,
ADD COLUMN special_instructions TEXT,
ADD COLUMN contact_phone VARCHAR(20);

-- Add new fields to payments table
ALTER TABLE payments
ADD COLUMN cardholder_name VARCHAR(255),
ADD COLUMN email VARCHAR(255);