const Prediction = require('../models/Prediction');

const getCropSuggestions = async (req, res) => {
  const { district, soilType, waterSource, season } = req.body;

  try {
    if (!district || !soilType || !waterSource || !season) {
      return res.status(400).json({
        success: false,
        message: 'Missing environmental parameters. Required: district, soilType, waterSource, season.'
      });
    }

    const recommendedCrops = await Prediction.predictCrops({ district, soilType, waterSource, season });
    
    return res.json({
      success: true,
      recommendations: recommendedCrops
    });
  } catch (err) {
    console.error('Prediction error: ', err);
    return res.status(500).json({ success: false, message: 'Server error calculating crop suggestions.' });
  }
};

const savePrediction = async (req, res) => {
  const { cropId, predictedYield, estimatedProfit, confidenceScore } = req.body;
  const farmerId = req.user.id;

  try {
    if (!cropId || !predictedYield || !estimatedProfit) {
      return res.status(400).json({ success: false, message: 'Required fields: cropId, predictedYield, estimatedProfit.' });
    }

    const predictionId = await Prediction.savePrediction({
      farmerId,
      cropId,
      predictedYield,
      estimatedProfit,
      confidenceScore: confidenceScore || 90.00
    });

    return res.status(201).json({
      success: true,
      message: 'Prediction saved successfully.',
      predictionId
    });
  } catch (err) {
    console.error('Error saving prediction: ', err);
    return res.status(500).json({ success: false, message: 'Server error saving crop prediction.' });
  }
};

module.exports = {
  getCropSuggestions,
  savePrediction
};
