const db = require('../config/db');

exports.getRecentUsers = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const [users] = await db.query(
      'SELECT id, first_name, last_name, name, email, phone, created_at FROM users ORDER BY created_at DESC LIMIT ?',
      [limit]
    );
    res.json(users);
  } catch (error) {
    console.error('Error fetching recent users:', error);
    res.status(500).json({ message: 'Error fetching recent users' });
  }
};

exports.getRecentBookings = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const [bookings] = await db.query(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.created_at, u.name as user_name, u.email as user_email, s.name as service_name, s.price as total_amount
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN services s ON b.service_id = s.id
       ORDER BY b.created_at DESC
       LIMIT ?`,
      [limit]
    );
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching recent bookings:', error);
    res.status(500).json({ message: 'Error fetching recent bookings' });
  }
}; 