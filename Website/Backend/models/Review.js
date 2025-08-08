const db = require('../config/db');

class Review {
  static async create({ bookingId, userId, rating, comment }) {
    const [result] = await db.execute(
      'INSERT INTO reviews (booking_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
      [bookingId, userId, rating, comment]
    );
    return result.insertId;
  }

  static async findByBookingId(bookingId) {
    const [rows] = await db.execute(`
      SELECT r.*, u.name as user_name
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.booking_id = ?
    `, [bookingId]);
    return rows[0];
  }

  static async findByServiceId(serviceId) {
    const [rows] = await db.execute(`
      SELECT r.*, u.name as user_name, b.booking_date
      FROM reviews r
      JOIN bookings b ON r.booking_id = b.id
      JOIN users u ON r.user_id = u.id
      WHERE b.service_id = ?
      ORDER BY r.review_date DESC
    `, [serviceId]);
    return rows;
  }

  static async getServiceAverageRating(serviceId) {
    const [rows] = await db.execute(`
      SELECT AVG(r.rating) as average_rating, COUNT(r.id) as total_reviews
      FROM reviews r
      JOIN bookings b ON r.booking_id = b.id
      WHERE b.service_id = ?
    `, [serviceId]);
    return rows[0];
  }

  static async update(bookingId, { rating, comment }) {
    const [result] = await db.execute(
      'UPDATE reviews SET rating = ?, comment = ?, updated_at = NOW() WHERE booking_id = ?',
      [rating, comment, bookingId]
    );
    return result.affectedRows > 0;
  }

  static async delete(bookingId) {
    const [result] = await db.execute(
      'DELETE FROM reviews WHERE booking_id = ?',
      [bookingId]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Review; 