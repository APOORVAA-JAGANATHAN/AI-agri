const db = require('../config/db');

class Weather {
  static async getByDistrict(districtName) {
    const rows = await db.query(
      'SELECT * FROM weather WHERE district = ? ORDER BY recorded_at DESC LIMIT 1',
      [districtName]
    );
    return rows[0] || null;
  }

  static async getAll() {
    return await db.query('SELECT * FROM weather ORDER BY district ASC');
  }

  static async update(districtName, data) {
    const existing = await db.query('SELECT id FROM weather WHERE district = ?', [districtName]);
    const {
      temp,
      humidity,
      wind_speed,
      rainfall = 0.00,
      uv_index = 5,
      sunrise = '06:00 AM',
      sunset = '06:30 PM',
      rain_alert = null,
      cyclone_alert = null
    } = data;

    if (existing.length > 0) {
      await db.query(
        `UPDATE weather 
         SET temp = ?, humidity = ?, wind_speed = ?, rainfall = ?, uv_index = ?, 
             sunrise = ?, sunset = ?, rain_alert = ?, cyclone_alert = ? 
         WHERE district = ?`,
        [temp, humidity, wind_speed, rainfall, uv_index, sunrise, sunset, rain_alert, cyclone_alert, districtName]
      );
      return existing[0].id;
    } else {
      const result = await db.query(
        `INSERT INTO weather (district, temp, humidity, wind_speed, rainfall, uv_index, sunrise, sunset, rain_alert, cyclone_alert) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [districtName, temp, humidity, wind_speed, rainfall, uv_index, sunrise, sunset, rain_alert, cyclone_alert]
      );
      return result.insertId;
    }
  }
}

module.exports = Weather;
