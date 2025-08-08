const db = require('../config/db');

class Notification {
  static async create({ userId, title, message, type = 'system' }) {
    const [result] = await db.execute(
      'INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)',
      [userId, title, message, type]
    );
    return result.insertId;
  }

  static async findByUserId(userId, limit = 20) {
    const [rows] = await db.execute(`
      SELECT * FROM notifications 
      WHERE user_id = ? 
      ORDER BY created_at DESC 
      LIMIT ?
    `, [userId, limit]);
    return rows;
  }

  static async getUnreadCount(userId) {
    const [rows] = await db.execute(`
      SELECT COUNT(*) as count 
      FROM notifications 
      WHERE user_id = ? AND is_read = FALSE
    `, [userId]);
    return rows[0].count;
  }

  static async markAsRead(id) {
    const [result] = await db.execute(
      'UPDATE notifications SET is_read = TRUE WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }

  static async markAllAsRead(userId) {
    const [result] = await db.execute(
      'UPDATE notifications SET is_read = TRUE WHERE user_id = ?',
      [userId]
    );
    return result.affectedRows > 0;
  }

  static async deleteOld(userId, days = 30) {
    const [result] = await db.execute(
      'DELETE FROM notifications WHERE user_id = ? AND created_at < DATE_SUB(NOW(), INTERVAL ? DAY)',
      [userId, days]
    );
    return result.affectedRows;
  }

  // Create booking notification
  static async createBookingNotification(userId, booking) {
    const title = 'Booking Confirmed';
    const message = `Your booking for ${booking.service_name} on ${new Date(booking.booking_date).toLocaleDateString()} at ${booking.booking_time} has been confirmed.`;
    return this.create({ userId, title, message, type: 'booking' });
  }

  // Create payment notification
  static async createPaymentNotification(userId, amount) {
    const title = 'Payment Received';
    const message = `Payment of $${amount} has been received. Thank you for your business!`;
    return this.create({ userId, title, message, type: 'payment' });
  }

  // Create reminder notification
  static async createReminderNotification(userId, booking) {
    const title = 'Appointment Reminder';
    const message = `Reminder: You have a cleaning appointment tomorrow for ${booking.service_name} at ${booking.booking_time}.`;
    return this.create({ userId, title, message, type: 'reminder' });
  }
}

module.exports = Notification; 