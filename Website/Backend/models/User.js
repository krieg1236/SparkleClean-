const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  static async create({ firstName, lastName, name, email, password, phone, isAdmin = false }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // If name is not provided, build it from firstName and lastName
    if (!name) {
      name = ((firstName || '') + ' ' + (lastName || '')).trim();
    }
    
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, is_admin) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, isAdmin]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT id, name, email, is_admin FROM users WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = User; 