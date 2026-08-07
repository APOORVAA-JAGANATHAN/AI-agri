const db = require('../config/db');

const Season = {
  getByLang: async (lang) => {
    return await db.query('SELECT * FROM seasons WHERE lang = ?', [lang]);
  },
  getAll: async () => {
    return await db.query('SELECT * FROM seasons');
  }
};

module.exports = Season;
