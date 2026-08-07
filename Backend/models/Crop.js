const db = require('../config/db');

class Crop {
  static async getAll() {
    return await db.query('SELECT * FROM crops');
  }

  static async getById(id) {
    const rows = await db.query('SELECT * FROM crops WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async findSuggestions({ season, waterRequirement, soilType }) {
    let sql = 'SELECT * FROM crops WHERE 1=1';
    const params = [];

    if (season) {
      sql += ' AND (season = ? OR season = "Year-round")';
      params.push(season);
    }
    if (waterRequirement) {
      sql += ' AND water_requirement = ?';
      params.push(waterRequirement);
    }
    if (soilType) {
      sql += ' AND soil_requirement LIKE ?';
      params.push(`%${soilType}%`);
    }

    return await db.query(sql, params);
  }

  static async getExports() {
    return await db.query(
      `SELECT e.*, c.name AS crop_name, c.expected_yield, c.investment_per_acre 
       FROM exports e 
       JOIN crops c ON e.crop_id = c.id`
    );
  }

  static async getImports() {
    return await db.query(
      `SELECT i.*, c.name AS crop_name 
       FROM imports i 
       JOIN crops c ON i.crop_id = c.id`
    );
  }
}

module.exports = Crop;
