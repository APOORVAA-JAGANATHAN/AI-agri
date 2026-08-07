const db = require('../config/db');

class Market {
  static async getAll() {
    return await db.query('SELECT * FROM markets');
  }

  static async getById(id) {
    const rows = await db.query('SELECT * FROM markets WHERE id = ?', [id]);
    return rows[0] || null;
  }

  static async getPrices({ district, marketId, cropId, state, date }) {
    let sql = `
      SELECT p.*, m.name AS market_name, m.district, m.state, c.name AS crop_name, c.expected_yield
      FROM prices p
      JOIN markets m ON p.market_id = m.id
      JOIN crops c ON p.crop_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (district) {
      sql += ' AND m.district = ?';
      params.push(district);
    }
    if (state) {
      sql += ' AND m.state = ?';
      params.push(state);
    }
    if (marketId) {
      sql += ' AND p.market_id = ?';
      params.push(marketId);
    }
    if (cropId) {
      sql += ' AND p.crop_id = ?';
      params.push(cropId);
    }
    if (date) {
      sql += ' AND DATE(p.price_date) = ?';
      params.push(date);
    }

    sql += ' ORDER BY p.price_date DESC, p.modal_price DESC';
    return await db.query(sql, params);
  }

  static async getDistrictSummary() {
    return await db.query(
      `SELECT m.district, COUNT(DISTINCT m.id) as markets_count, COUNT(p.id) as price_records_count, AVG(p.modal_price) as avg_price
       FROM markets m
       LEFT JOIN prices p ON m.id = p.market_id
       GROUP BY m.district`
    );
  }
}

module.exports = Market;
