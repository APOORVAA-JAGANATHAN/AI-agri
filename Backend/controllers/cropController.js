const Crop = require('../models/Crop');

const getCrops = async (req, res) => {
  try {
    const crops = await Crop.getAll();
    return res.json({ success: true, crops });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error listing crops.' });
  }
};

const getCropById = async (req, res) => {
  try {
    const crop = await Crop.getById(req.params.id);
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    return res.json({ success: true, crop });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error fetching crop details.' });
  }
};

const getSuggestions = async (req, res) => {
  const { season, waterRequirement, soilType } = req.query;
  try {
    const suggestions = await Crop.findSuggestions({ season, waterRequirement, soilType });
    return res.json({ success: true, suggestions });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error generating suggestions.' });
  }
};

const getExports = async (req, res) => {
  try {
    const exports = await Crop.getExports();
    return res.json({ success: true, exports });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error fetching export details.' });
  }
};

const getImports = async (req, res) => {
  try {
    const imports = await Crop.getImports();
    return res.json({ success: true, imports });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error fetching import details.' });
  }
};

const Season = require('../models/Season');

const getSeasons = async (req, res) => {
  const lang = req.query.lang || 'en';
  try {
    const seasons = await Season.getByLang(lang);
    return res.json({ success: true, seasons });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error fetching seasons.' });
  }
};

module.exports = {
  getCrops,
  getCropById,
  getSuggestions,
  getExports,
  getImports,
  getSeasons
};
