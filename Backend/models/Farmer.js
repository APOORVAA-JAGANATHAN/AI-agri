const db = require('../config/db');

class Farmer {
  static async findByUserId(userId) {
    const rows = await db.query(
      `SELECT f.*, u.name, u.email, u.language 
       FROM farmers f 
       JOIN users u ON f.user_id = u.id 
       WHERE f.user_id = ?`,
      [userId]
    );
    return rows[0] || null;
  }

  static async createOrUpdate(userId, data) {
    const existing = await db.query('SELECT id FROM farmers WHERE user_id = ?', [userId]);
    const {
      district,
      village = '',
      farm_size = 0,
      water_source = '',
      soil_type = '',
      current_crop = '',
      previous_crop = '',
      experience = 0,
      bank_details = '',
      insurance = ''
    } = data;

    if (existing.length > 0) {
      await db.query(
        `UPDATE farmers 
         SET district = ?, village = ?, farm_size = ?, water_source = ?, soil_type = ?, 
             current_crop = ?, previous_crop = ?, experience = ?, bank_details = ?, insurance = ? 
         WHERE user_id = ?`,
        [district, village, farm_size, water_source, soil_type, current_crop, previous_crop, experience, bank_details, insurance, userId]
      );
      return existing[0].id;
    } else {
      const result = await db.query(
        `INSERT INTO farmers (user_id, district, village, farm_size, water_source, soil_type, current_crop, previous_crop, experience, bank_details, insurance) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, district, village, farm_size, water_source, soil_type, current_crop, previous_crop, experience, bank_details, insurance]
      );
      return result.insertId;
    }
  }

  static async getCropHistory(userId) {
    // Select completed orders or predictions associated with the farmer's crop history
    return await db.query(
      `SELECT p.id, c.name AS crop_name, p.predicted_yield, p.estimated_profit, p.confidence_score, p.created_at
       FROM predictions p
       JOIN crops c ON p.crop_id = c.id
       WHERE p.farmer_id = ?
       ORDER BY p.created_at DESC`,
      [userId]
    );
  }
}

module.exports = Farmer;
