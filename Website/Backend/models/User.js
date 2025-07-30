const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  static async create({ firstName, lastName, name, email, password, phone, isAdmin = false }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // If name is not provided, build it from firstName and lastName
    if (!name) {
      name = ((firstName || '') + ' ' + (lastName || '')).trim();
    }
    
    // Check if the database has the new fields
    const [columns] = await db.execute('SHOW COLUMNS FROM users');
    const hasFirstName = columns.some(col => col.Field === 'first_name');
    const hasLastName = columns.some(col => col.Field === 'last_name');
    const hasPhone = columns.some(col => col.Field === 'phone');

    if (hasFirstName && hasLastName && hasPhone) {
      // Use the new schema with firstName, lastName, phone
      const [result] = await db.execute(
        'INSERT INTO users (first_name, last_name, name, email, password, phone, is_admin) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [firstName, lastName, name, email, hashedPassword, phone, isAdmin]
      );git
      return result.insertId;
    } else {
      // Use the old schema without firstName, lastName, phone
      const [result] = await db.execute(
        'INSERT INTO users (name, email, password, is_admin) VALUES (?, ?, ?, ?)',
        [name, email, hashedPassword, isAdmin]
      );
      return result.insertId;
    }
  }

  static async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT id, name, email, is_admin, first_name, last_name, phone FROM users WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = User; 