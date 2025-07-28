const db = require('../config/db');

class Payment {
  static async create({ bookingId, amount, paymentMethod, transactionId, cardholderName, email }) {
    const [result] = await db.execute(
      'INSERT INTO payments (booking_id, amount, payment_method, transaction_id, cardholder_name, email, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [bookingId, amount, paymentMethod, transactionId, cardholderName || null, email || null, 'completed']
    );
    return result.insertId;
  }

  static async findById(id) {
    const [rows] = await db.execute(`
      SELECT p.*, b.booking_date, b.booking_time, s.name as service_name
      FROM payments p
      JOIN bookings b ON p.booking_id = b.id
      JOIN services s ON b.service_id = s.id
      WHERE p.id = ?
    `, [id]);
    return rows[0];
  }

  static async findByBookingId(bookingId) {
    const [rows] = await db.execute('SELECT * FROM payments WHERE booking_id = ?', [bookingId]);
    return rows[0];
  }

  static async updateStatus(id, status) {
    const [result] = await db.execute(
      'UPDATE payments SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Payment; 