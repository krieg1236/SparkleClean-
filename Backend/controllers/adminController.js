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