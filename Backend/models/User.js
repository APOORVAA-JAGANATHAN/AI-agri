const db = require('../config/db');

class User {
  static async findByEmail(email) {
    const rows = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  }

  static async findById(id) {
    const rows = await db.query('SELECT id, name, email, role, language, created_at FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async create({ name, email, password, role, language = 'en' }) {
    const result = await db.query(
      'INSERT INTO users (name, email, password, role, language) VALUES (?, ?, ?, ?, ?)',
      [name, email, password, role, language]
    );
    return result.insertId;
  }

  static async updateLanguage(id, language) {
    await db.query('UPDATE users SET language = ? WHERE id = ?', [language, id]);
  }

  static async getAll() {
    return await db.query('SELECT id, name, email, role, language, created_at FROM users');
  }

  static async delete(id) {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
  }
}

module.exports = User;
