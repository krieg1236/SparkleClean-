ALTER TABLE users
  ADD COLUMN first_name VARCHAR(255) AFTER id,
  ADD COLUMN last_name VARCHAR(255) AFTER first_name,
  ADD COLUMN phone VARCHAR(50) AFTER email; 