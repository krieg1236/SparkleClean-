-- =====================================================
-- Add Sample Reviews for Testing Real Reviews Feature
-- =====================================================

USE sparkleclean;

-- Add sample reviews for existing bookings
INSERT INTO reviews (booking_id, user_id, rating, comment) VALUES
(3, 3, 5, 'Amazing deep cleaning service! My kitchen and bathrooms have never looked better. The team was thorough and professional.'),
(4, 3, 5, 'Perfect move-out cleaning! Got my full deposit back thanks to their excellent work. Highly recommended!'),
(5, 3, 4, 'Great commercial cleaning service. Our office looks spotless and the team was very professional.'),
(6, 6, 5, 'Outstanding window cleaning! Crystal clear views now. The team was careful and efficient.'),
(7, 4, 5, 'Post-construction cleanup was incredible. They removed all the dust and debris perfectly.'),
(8, 4, 4, 'Good residential cleaning service. Very satisfied with the results and the team was friendly.'),
(9, 4, 5, 'Excellent service! The cleaners were punctual, professional, and left my home sparkling clean.'),
(10, 4, 5, 'Best cleaning service I\'ve ever used! Attention to detail was outstanding. Will definitely book again.'),
(11, 8, 4, 'Very good deep cleaning. The team worked hard and the results were impressive.'),
(12, 10, 5, 'Fantastic move-in cleaning! My new place is spotless and ready for me to move in. Thank you!');

-- Check existing reviews
SELECT r.*, u.name as user_name, s.name as service_name 
FROM reviews r 
JOIN users u ON r.user_id = u.id 
JOIN bookings b ON r.booking_id = b.id 
JOIN services s ON b.service_id = s.id 
ORDER BY r.review_date DESC; 