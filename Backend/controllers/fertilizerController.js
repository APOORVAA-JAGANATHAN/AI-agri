const Fertilizer = require('../models/Fertilizer');

const recommendFertilizer = async (req, res) => {
  try {
    const params = {
      ...req.body,
      soilReport: req.file ? req.file.filename : req.body.soilReport
    };

    const crop = params.crop || params.cropName;
    if (!crop && params.n === undefined) {
      return res.status(400).json({ success: false, message: 'Crop name is required.' });
    }

    const recommendation = await Fertilizer.getRecommendation(params);
    
    return res.json({
      success: true,
      recommendation
    });
  } catch (err) {
    console.error('Error recommending fertilizer: ', err);
    return res.status(500).json({ success: false, message: 'Server error generating fertilizer recommendation.' });
  }
};

module.exports = {
  recommendFertilizer
};
