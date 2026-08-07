const Market = require('../models/Market');

const getMarkets = async (req, res) => {
  try {
    const markets = await Market.getAll();
    return res.json({ success: true, markets });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error listing markets.' });
  }
};

const getMarketPrices = async (req, res) => {
  const { district, marketId, cropId, state, date } = req.query;
  try {
    const prices = await Market.getPrices({ district, marketId, cropId, state, date });
    return res.json({ success: true, prices });
  } catch (err) {
    console.error('Error fetching market prices: ', err);
    return res.status(500).json({ success: false, message: 'Server error fetching market prices.' });
  }
};

const getDistrictSummary = async (req, res) => {
  try {
    const summaries = await Market.getDistrictSummary();
    return res.json({ success: true, summaries });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error generating district summary.' });
  }
};

module.exports = {
  getMarkets,
  getMarketPrices,
  getDistrictSummary
};
