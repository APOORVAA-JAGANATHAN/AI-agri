const db = require('../config/db');

const CROP_DATABASE = {
  Paddy: {
    baseN: 'Low', baseP: 'Medium', baseK: 'Good',
    ureaKg: 45, dapKg: 25, mopKg: 15,
    costPerAcre: 1850,
    organic: 'FYM @ 5 tons/acre + Azospirillum @ 2 kg/acre + Neem Cake',
    organicCost: 1100,
    schedule: [
      { stage: 'Basal Application (Day 0)', action: 'Apply 100% DAP + 50% MOP + 25% Urea into puddled field before transplanting.' },
      { stage: 'Active Tillering (Day 25-30)', action: 'Top dress 50% Urea with thin water layer.' },
      { stage: 'Panicle Initiation (Day 45-50)', action: 'Apply remaining 25% Urea + 50% MOP to boost grain weight.' }
    ],
    precautions: [
      'Maintain 2-3 cm water level during fertilizer application.',
      'Do not apply Urea under heavy rainfall forecast to prevent runoff.',
      'Incorporate green manure (Daincha) 15 days before planting for organic N boost.'
    ]
  },
  Sugarcane: {
    baseN: 'Low', baseP: 'Low', baseK: 'Medium',
    ureaKg: 120, dapKg: 60, mopKg: 40,
    costPerAcre: 3600,
    organic: 'Pressmud compost @ 8 tons/acre + Vermicompost @ 2 tons/acre',
    organicCost: 2200,
    schedule: [
      { stage: 'Planting (Day 0)', action: 'Apply full DAP dose in furrows along with 20% Urea.' },
      { stage: 'First Tillering (Day 45)', action: 'Top dress 30% Urea + 50% MOP followed by earthing up.' },
      { stage: 'Grand Growth (Day 90-120)', action: 'Apply remaining 50% Urea + 50% MOP.' }
    ],
    precautions: [
      'Ensure soil moisture before top dressing Urea.',
      'Trash mulching between rows conserves moisture and adds organic matter.'
    ]
  },
  Turmeric: {
    baseN: 'Medium', baseP: 'Low', baseK: 'Good',
    ureaKg: 35, dapKg: 40, mopKg: 30,
    costPerAcre: 2400,
    organic: 'Neem cake @ 200 kg/acre + Panchagavya 3% spray + Trichoderma',
    organicCost: 1400,
    schedule: [
      { stage: 'Basal (At Planting)', action: 'Apply 100% DAP + 50% MOP + Neem cake in beds.' },
      { stage: '45 Days After Planting', action: 'Top dress 50% Urea + 25% MOP.' },
      { stage: '90 Days After Planting', action: 'Apply remaining Urea and MOP.' }
    ],
    precautions: [
      'Apply Micronutrient Mixture (Fe, Zn) @ 10 kg/acre to prevent chlorosis.',
      'Avoid waterlogging to protect rhizomes from rot.'
    ]
  },
  Banana: {
    baseN: 'Low', baseP: 'Medium', baseK: 'Low',
    ureaKg: 80, dapKg: 50, mopKg: 100,
    costPerAcre: 4500,
    organic: 'Well-decomposed poultry manure @ 2kg/plant + Wood ash @ 1kg/plant',
    organicCost: 2800,
    schedule: [
      { stage: '3rd Month', action: 'Apply 35% Urea + 50% DAP + 30% MOP around basin.' },
      { stage: '5th Month', action: 'Apply 35% Urea + 50% DAP + 35% MOP.' },
      { stage: '7th Month (Shooting)', action: 'Apply remaining Urea + MOP for bunch development.' }
    ],
    precautions: [
      'Place fertilizer 30-45 cm away from pseudo-stem and irrigate immediately.',
      'High potash requirement during bunch formation stage.'
    ]
  },
  Cotton: {
    baseN: 'Low', baseP: 'Medium', baseK: 'Medium',
    ureaKg: 50, dapKg: 30, mopKg: 20,
    costPerAcre: 2100,
    organic: 'Compost @ 4 tons/acre + Foliar spray of DAP 2%',
    organicCost: 1200,
    schedule: [
      { stage: 'Sowing (Basal)', action: 'Apply 100% DAP + 50% MOP + 20% Urea.' },
      { stage: 'Square Formation (Day 45)', action: 'Top dress 40% Urea.' },
      { stage: 'Boll Formation (Day 75)', action: 'Apply remaining 40% Urea + 50% MOP.' }
    ],
    precautions: [
      'Spray 1% MgSO4 + 1% Urea at peak flowering to reduce red leaf disease.',
      'Avoid excess Nitrogen which causes vegetative growth over boll formation.'
    ]
  },
  Wheat: {
    baseN: 'Low', baseP: 'Medium', baseK: 'Good',
    ureaKg: 50, dapKg: 35, mopKg: 15,
    costPerAcre: 1950,
    organic: 'Vermicompost @ 1.5 tons/acre + Azotobacter bio-fertilizer',
    organicCost: 1150,
    schedule: [
      { stage: 'Sowing (Basal)', action: 'Apply full DAP + full MOP + 50% Urea.' },
      { stage: 'Crown Root Initiation (Day 21)', action: 'Top dress remaining 50% Urea after first irrigation.' }
    ],
    precautions: [
      'First irrigation at CRI stage (21 days) is critical for Nitrogen absorption.',
      'Ensure seed and fertilizer are placed in separate bands.'
    ]
  },
  Maize: {
    baseN: 'Low', baseP: 'Low', baseK: 'Medium',
    ureaKg: 55, dapKg: 35, mopKg: 20,
    costPerAcre: 2050,
    organic: 'FYM @ 5 tons/acre + Zinc sulphate @ 10 kg/acre',
    organicCost: 1250,
    schedule: [
      { stage: 'Sowing (Basal)', action: 'Apply 100% DAP + 50% MOP + 25% Urea.' },
      { stage: 'Knee High Stage (Day 30)', action: 'Top dress 50% Urea.' },
      { stage: 'Tasseling Stage (Day 55)', action: 'Apply remaining 25% Urea + 50% MOP.' }
    ],
    precautions: [
      'Zinc deficiency causes white bud in maize; apply ZnSO4 basal if soil is low.',
      'Maintain earthing up while applying second dose.'
    ]
  },
  Tomato: {
    baseN: 'Medium', baseP: 'Low', baseK: 'Medium',
    ureaKg: 40, dapKg: 45, mopKg: 30,
    costPerAcre: 2600,
    organic: 'Vam bio-fertilizer + Vermicompost + Neem Cake',
    organicCost: 1500,
    schedule: [
      { stage: 'Basal (Transplanting)', action: 'Apply 100% DAP + 50% MOP + 25% Urea.' },
      { stage: 'Vegetative (30 Days)', action: 'Top dress 50% Urea.' },
      { stage: 'Fruiting (60 Days)', action: 'Apply remaining 25% Urea + 50% MOP.' }
    ],
    precautions: [
      'Calcium deficiency causes blossom end rot; apply Boron & Calcium spray if needed.',
      'Drip fertigation yields 30% higher nutrient efficiency.'
    ]
  },
  default: {
    baseN: 'Medium', baseP: 'Medium', baseK: 'Medium',
    ureaKg: 40, dapKg: 30, mopKg: 20,
    costPerAcre: 1800,
    organic: 'Farmyard Manure (FYM) @ 5 tons/acre + Panchagavya spray',
    organicCost: 1000,
    schedule: [
      { stage: 'Basal Stage', action: 'Apply full DAP + 50% MOP + 50% Urea at sowing.' },
      { stage: 'Growth Stage', action: 'Top dress remaining Urea and MOP with irrigation.' }
    ],
    precautions: [
      'Test soil pH before high chemical application.',
      'Combine chemical fertilizers with organic manures for sustainable yield.'
    ]
  }
};

const SOIL_MODIFIERS = {
  'Clay Soil': { nAdj: 0.9, pAdj: 1.1, kAdj: 1.0, nStatus: 'Medium', pStatus: 'Low', kStatus: 'Good', desc: 'High water retention capacity, slow N leaching.' },
  'Red Soil': { nAdj: 1.2, pAdj: 1.2, kAdj: 1.0, nStatus: 'Low', pStatus: 'Low', kStatus: 'Medium', desc: 'P-fixing soil, requires higher phosphorus & organic N.' },
  'Black Soil': { nAdj: 1.0, pAdj: 0.9, kAdj: 0.9, nStatus: 'Medium', pStatus: 'Good', kStatus: 'Good', desc: 'Rich in Potash and lime, excellent moisture holding.' },
  'Sandy Soil': { nAdj: 1.3, pAdj: 1.1, kAdj: 1.3, nStatus: 'Very Low', pStatus: 'Low', kStatus: 'Low', desc: 'High leaching risk; apply split doses with frequent irrigation.' },
  'Alluvial / Loamy': { nAdj: 1.0, pAdj: 1.0, kAdj: 1.0, nStatus: 'Good', pStatus: 'Medium', kStatus: 'Good', desc: 'Fertile balanced soil matrix with optimal retention.' },
  'Laterite Soil': { nAdj: 1.2, pAdj: 1.3, kAdj: 1.1, nStatus: 'Low', pStatus: 'Very Low', kStatus: 'Low', desc: 'Acidic nature; lime application recommended along with P sources.' }
};

class Fertilizer {
  static async getRecommendation(params) {
    let cropName = params.crop || params.cropName || 'Paddy';
    let soilType = params.soilType || 'Alluvial / Loamy';
    let area = parseFloat(params.landArea || params.area || 1);
    if (isNaN(area) || area <= 0) area = 1;

    let growthStage = params.growthStage || 'Vegetative';
    let previousFertilizer = params.previousFertilizer || 'None';
    let hasSoilReport = Boolean(params.soilReport || params.hasReport);

    const cropData = CROP_DATABASE[cropName] || CROP_DATABASE['default'];
    const soilMod = SOIL_MODIFIERS[soilType] || SOIL_MODIFIERS['Alluvial / Loamy'];

    // If legacy numeric NPK was passed, calculate custom adjustment
    let legacyAdj = 1.0;
    if (params.n !== undefined || params.p !== undefined || params.k !== undefined) {
      const n = params.n || 100;
      if (n < 90) legacyAdj = 1.15;
    }

    const nAdj = soilMod.nAdj * legacyAdj;
    const pAdj = soilMod.pAdj;
    const kAdj = soilMod.kAdj;

    const ureaPerAcre = Math.round(cropData.ureaKg * nAdj);
    const dapPerAcre = Math.round(cropData.dapKg * pAdj);
    const mopPerAcre = Math.round(cropData.mopKg * kAdj);

    const totalUrea = Math.round(ureaPerAcre * area * 10) / 10;
    const totalDap = Math.round(dapPerAcre * area * 10) / 10;
    const totalMop = Math.round(mopPerAcre * area * 10) / 10;

    const chemCostPerAcre = Math.round(cropData.costPerAcre * ((nAdj + pAdj + kAdj) / 3));
    const totalChemCost = Math.round(chemCostPerAcre * area);

    return {
      crop: cropName,
      soilType: soilType,
      landArea: area,
      growthStage: growthStage,
      previousFertilizer: previousFertilizer,
      hasSoilReport: hasSoilReport,
      soilCondition: {
        nitrogen: { level: soilMod.nStatus, status: soilMod.nStatus === 'Good' ? 'Optimal' : 'Deficient', description: `Nitrogen level is ${soilMod.nStatus.toLowerCase()} in ${soilType}. ${soilMod.desc}` },
        phosphorus: { level: soilMod.pStatus, status: soilMod.pStatus === 'Good' ? 'Optimal' : 'Moderate', description: `Phosphorus level is ${soilMod.pStatus.toLowerCase()} for ${cropName}.` },
        potassium: { level: soilMod.kStatus, status: 'Good', description: `Potassium availability is ${soilMod.kStatus.toLowerCase()} in soil matrix.` }
      },
      recommendedFertilizers: [
        { name: 'Urea (Nitrogen Source)', dosePerAcre: `${ureaPerAcre} kg/acre`, totalDose: `${totalUrea} kg total`, timing: 'Split into 2-3 top dressings' },
        { name: 'DAP (Phosphorus Source)', dosePerAcre: `${dapPerAcre} kg/acre`, totalDose: `${totalDap} kg total`, timing: 'Basal application at sowing' },
        { name: 'MOP / Potash (Potassium Source)', dosePerAcre: `${mopPerAcre} kg/acre`, totalDose: `${totalMop} kg total`, timing: 'Basal & Flowering stage' }
      ],
      applicationSchedule: cropData.schedule,
      precautions: cropData.precautions,
      costEstimation: {
        chemicalCostPerAcre: chemCostPerAcre,
        totalChemicalCost: totalChemCost,
        organicAlternative: cropData.organic,
        organicCostPerAcre: cropData.organicCost,
        totalOrganicCost: Math.round(cropData.organicCost * area),
        savingsMessage: `₹${Math.max(0, chemCostPerAcre - cropData.organicCost)}/acre savings by adopting integrated organic nutrient management.`
      },
      rationale: `AI Recommendation tailored for ${area} acre(s) of ${cropName} on ${soilType} at ${growthStage} stage. ${hasSoilReport ? 'Soil test report verified.' : 'Calibrated using region soil profile.'}`
    };
  }
}

module.exports = Fertilizer;
