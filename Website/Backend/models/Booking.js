const db = require('../config/db');

class Booking {
  static async create({ userId, serviceId, bookingDate, bookingTime, address, specialInstructions, contactPhone }) {
    const [result] = await db.execute(
      'INSERT INTO bookings (user_id, service_id, booking_date, booking_time, address, special_instructions, contact_phone) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, serviceId, bookingDate, bookingTime, address || null, specialInstructions || null, contactPhone || null]
    );
    return result.insertId;
  }

  static async findById(id) {
    const [rows] = await db.execute(`
      SELECT b.*, s.name as service_name, s.price, s.duration, u.name as user_name, u.email
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      JOIN users u ON b.user_id = u.id
      WHERE b.id = ?
    `, [id]);
    return rows[0];
  }

  static async findByUserId(userId) {
    const [rows] = await db.execute(`
      SELECT b.*, s.name as service_name, s.price, s.duration
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      WHERE b.user_id = ?
      ORDER BY b.booking_date DESC, b.booking_time DESC
    `, [userId]);
    return rows;
  }

  static async updateStatus(id, status) {
    const [result] = await db.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  }

  static async checkAvailability(serviceId, bookingDate, bookingTime) {
    const [rows] = await db.execute(`
      SELECT COUNT(*) as count
      FROM bookings
      WHERE service_id = ?
      AND booking_date = ?
      AND booking_time = ?
      AND status != 'cancelled'
    `, [serviceId, bookingDate, bookingTime]);
    return rows[0].count === 0;
  }

  static async findAll() {
    const [rows] = await db.execute(`
      SELECT b.*, s.name as service_name, s.price, s.duration, u.name as user_name, u.email
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      JOIN users u ON b.user_id = u.id
      ORDER BY b.booking_date DESC, b.booking_time DESC
    `);
    return rows;
  }
}

module.exports = Booking;