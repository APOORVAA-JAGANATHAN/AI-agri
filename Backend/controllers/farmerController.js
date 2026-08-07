const Farmer = require('../models/Farmer');

const getHistory = async (req, res) => {
  try {
    const history = await Farmer.getCropHistory(req.user.id);
    return res.json({ success: true, history });
  } catch (err) {
    console.error('Error fetching crop history: ', err);
    return res.status(500).json({ success: false, message: 'Error retrieving crop history.' });
  }
};

module.exports = {
  getHistory
};
