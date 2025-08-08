const db = require('../config/db');

class Invoice {
  static async create({ bookingId, userId, amount, billingDetails }) {
    const [result] = await db.execute(
      'INSERT INTO invoices (booking_id, user_id, amount, billing_address, billing_email, billing_phone, invoice_date, status) VALUES (?, ?, ?, ?, ?, ?, NOW(), ?)',
      [
        bookingId,
        userId,
        amount,
        billingDetails.address || null,
        billingDetails.email || null,
        billingDetails.phone || null,
        'pending'
      ]
    );
    return result.insertId;
  }

  static async findById(id) {
    const [rows] = await db.execute(`
      SELECT i.*, b.booking_date, b.booking_time, s.name as service_name, u.name as user_name
      FROM invoices i
      JOIN bookings b ON i.booking_id = b.id
      JOIN services s ON b.service_id = s.id
      JOIN users u ON i.user_id = u.id
      WHERE i.id = ?
    `, [id]);
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await db.execute(`
      SELECT i.*, b.booking_date, b.booking_time, s.name as service_name
      FROM invoices i
      JOIN bookings b ON i.booking_id = b.id
      JOIN services s ON b.service_id = s.id
      WHERE i.user_id = ?
      ORDER BY i.invoice_date DESC
    `, [userId]);
    return rows;
  }

  static async updateStatus(id, status) {
    const [result] = await db.execute(
      'UPDATE invoices SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  }

  static async getMonthlyStats(userId, month, year) {
    const [rows] = await db.execute(`
      SELECT 
        COUNT(*) as total_invoices,
        SUM(amount) as total_amount,
        SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) as paid_amount,
        SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) as pending_amount
      FROM invoices 
      WHERE user_id = ? 
      AND MONTH(invoice_date) = ? 
      AND YEAR(invoice_date) = ?
    `, [userId, month, year]);
    return rows[0];
  }
}

module.exports = Invoice; 