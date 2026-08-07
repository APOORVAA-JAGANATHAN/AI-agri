const db = require('../config/db');

class Prediction {
  static async predictCrops({ district, soilType, waterSource, season }) {
    // 1. Fetch all crops
    const crops = await db.query('SELECT * FROM crops');
    
    // 2. Score crops based on compatibility parameters
    const scoredCrops = crops.map(crop => {
      let score = 0;
      const reasons = [];

      // A. Season check
      if (season && (crop.season.toLowerCase() === season.toLowerCase() || crop.season === 'Year-round')) {
        score += 30;
        reasons.push(`Perfect match for the ${season} season.`);
      }

      // B. Soil check
      if (soilType) {
        const soilReq = crop.soil_requirement.toLowerCase();
        const inputSoil = soilType.toLowerCase();
        if (soilReq.includes(inputSoil) || (inputSoil === 'clayey' && soilReq.includes('clay')) || (inputSoil === 'sandy' && soilReq.includes('sandy'))) {
          score += 25;
          reasons.push(`Well-suited for ${soilType} soil conditions.`);
        } else {
          score += 5;
          reasons.push(`Compatible with soil (requires standard conditioning).`);
        }
      }

      // C. Water requirement vs water source check
      if (waterSource) {
        const source = waterSource.toLowerCase();
        const req = crop.water_requirement.toLowerCase();
        if (req === 'high') {
          if (source.includes('canal') || source.includes('well')) {
            score += 20;
            reasons.push('High water requirement is met by your irrigation sources (canal/well).');
          } else {
            score -= 10;
            reasons.push('High water requirement may face risk under rainfed/borewell limitations.');
          }
        } else if (req === 'medium') {
          score += 15;
          reasons.push('Medium water requirement is easily supported.');
        } else if (req === 'low') {
          score += 20;
          reasons.push('Low water requirement minimizes irrigation risk.');
        }
      }

      // D. District profile check
      // Fetch major crops of this district to see if commonly cultivated
      return {
        ...crop,
        match_score: Math.min(100, Math.max(10, score + 25)), // base boost
        suitability_reasons: reasons
      };
    });

    // Sort by match score descending
    return scoredCrops.sort((a, b) => b.match_score - a.match_score);
  }

  static async savePrediction({ farmerId, cropId, predictedYield, estimatedProfit, confidenceScore }) {
    const result = await db.query(
      `INSERT INTO predictions (farmer_id, crop_id, predicted_yield, estimated_profit, confidence_score) 
       VALUES (?, ?, ?, ?, ?)`,
      [farmerId, cropId, predictedYield, estimatedProfit, confidenceScore]
    );
    return result.insertId;
  }
}

module.exports = Prediction;
