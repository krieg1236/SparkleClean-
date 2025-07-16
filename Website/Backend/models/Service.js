const db = require('../config/db');

class Service {
  static async create({ name, description, price, duration }) {
    const [result] = await db.execute(
      'INSERT INTO services (name, description, price, duration) VALUES (?, ?, ?, ?)',
      [name, description, price, duration]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await db.execute('SELECT * FROM services');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM services WHERE id = ?', [id]);
    return rows[0];
  }

  static async update(id, { name, description, price, duration }) {
    const [result] = await db.execute(
      'UPDATE services SET name = ?, description = ?, price = ?, duration = ? WHERE id = ?',
      [name, description, price, duration, id]
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await db.execute('DELETE FROM services WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Service; 