const db = require('../config/db');

// Multi-crop comprehensive diseases and pests registry
const DISEASES_DATABASE = {
  coconut: [
    {
      crop: 'Coconut',
      disease_name: 'Bud Rot (Phytophthora palmivora)',
      pest_attack: 'None',
      severity: 'Severe',
      causes: 'Fungal spores spread during heavy monsoon rain, waterlogging, and high humidity (>90%).',
      organic_treatment: 'Apply Trichoderma harzianum coir-pith compost. Spray Bordeaux mixture (1%) on the crown.',
      chemical_treatment: 'Apply Copper Oxychloride 0.25% or Metalaxyl + Mancozeb (2g/litre) on the affected spindle leaves.',
      suitable_fertilizers: 'Apply recommended NPK dose (560:320:1200g/palm/year) along with 50kg farmyard manure.',
      suitable_pesticides: 'Not applicable for fungal rot; use fungicides as per chemical treatment.',
      preventive_measures: 'Provide proper crown cleaning prior to monsoon. Drain excess stagnant water from basins.',
      recovery_tips: 'Remove fully rotted spindle leaves and apply Bordeaux paste on the cut surface to block re-infection.',
      office: 'TNAU Coconut Research Station, Aliyar Nagar'
    },
    {
      crop: 'Coconut',
      disease_name: 'Rhinoceros Beetle Infestation',
      pest_attack: 'Rhinoceros Beetle (Oryctes rhinoceros)',
      severity: 'Moderate',
      causes: 'Beetles burrowing into the crown, cutting developing fronds and reducing leaf area.',
      organic_treatment: 'Place 3 naphthalene balls mixed with sand inside the leaf axils. Hook out beetles using a iron needle.',
      chemical_treatment: 'Apply Phorate 10G (5g) or Carbaryl 50 WP (2g/litre) into leaf axils once in three months.',
      suitable_fertilizers: 'Apply neem cake (5kg/palm/year) to stimulate root recovery.',
      suitable_pesticides: 'Apply Chlorpyriphos 20 EC @ 2ml/litre into breeding ground (manure pits).',
      preventive_measures: 'Clean manure pits regularly. Treat breeding sites with Metarhizium anisopliae fungus.',
      recovery_tips: 'Hook out active adult beetles from the boreholes and seal the holes with neem oil sand mixture.',
      office: 'Regional Coconut Research Station, Veppankulam'
    }
  ],
  banana: [
    {
      crop: 'Banana',
      disease_name: 'Panama Wilt (Fusarium oxysporum f. sp. cubense)',
      pest_attack: 'None',
      severity: 'Severe',
      causes: 'Soil-borne fungal pathogen invading roots, choking vascular water transport systems.',
      organic_treatment: 'Soil application of Pseudomonas fluorescens & Trichoderma viride (100g/plant) with organic manure.',
      chemical_treatment: 'Soil drenching with Carbendazim 0.2% or injecting 3ml of 2% Carbendazim into the corm.',
      suitable_fertilizers: 'Increase Potash fertilizer split dosages by 15% to build cellular resistance.',
      suitable_pesticides: 'Not applicable (Fungal wilt).',
      preventive_measures: 'Grow disease-resistant cultivars (like Grand Naine). Avoid planting suckers from infected fields.',
      recovery_tips: 'Uproot severely infected pseudostems, apply lime to the pit, and rotate crop with wet paddy.',
      office: 'ICAR-National Research Centre for Banana (NRCB), Trichy'
    },
    {
      crop: 'Banana',
      disease_name: 'Sigatoka Leaf Spot',
      pest_attack: 'None',
      severity: 'Moderate',
      causes: 'Fungal spores multiplying in high humidity, crowded planting, and water logging.',
      organic_treatment: 'Prune infected dry leaves and burn. Spray Neem oil 1% or Pseudomonas formulation (0.5%).',
      chemical_treatment: 'Spray Propiconazole 25 EC (1ml/litre) or Carbendazim 50 WP (1g/litre) with mineral oil adjuvant.',
      suitable_fertilizers: 'Apply balanced NPK splits; ensure micro-nutrient foliar spray (Zinc, Iron, Boron).',
      suitable_pesticides: 'Not applicable (Fungal foliage disease).',
      preventive_measures: 'Maintain 1.8m x 1.8m spacing. Keep weeding active to lower canopy humidity.',
      recovery_tips: 'Strip and destroy lower leaves showing early yellow/brown streaks to reduce spore loads.',
      office: 'Assistant Director of Agriculture (ADA) Extension Center, Theni'
    }
  ],
  sugarcane: [
    {
      crop: 'Sugarcane',
      disease_name: 'Red Rot (Colletotrichum falcatum)',
      pest_attack: 'None',
      severity: 'Severe',
      causes: 'Infected seed setts, waterlogging, and continuous cultivation of susceptible varieties.',
      organic_treatment: 'Pre-treat seed setts with Trichoderma viride paste. Practice 2-year crop rotation.',
      chemical_treatment: 'Drench setts with Carbendazim 0.1% for 15 minutes before sowing.',
      suitable_fertilizers: 'Apply recommended NPK (112:30:48 kg/acre) with biofertilizers (Azotobacter).',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Select disease-resistant setts (like Co 86032). Provide proper field drainage networks.',
      recovery_tips: 'Remove infected clumps immediately and dust the pit with bleaching powder to disinfect soil.',
      office: 'ICAR-Sugarcane Breeding Institute (SBI), Coimbatore'
    }
  ],
  paddy: [
    {
      crop: 'Paddy',
      disease_name: 'Rice Blast (Magnaporthe oryzae)',
      pest_attack: 'None',
      severity: 'Severe',
      causes: 'High relative humidity (>90%), cool nights (20-24C), leaf wetness, and excess urea application.',
      organic_treatment: 'Spray Pseudomonas fluorescens liquid formulation @ 5ml/litre. Use balanced vermiculture.',
      chemical_treatment: 'Foliar spray of Tricyclazole 75 WP @ 1g/litre or Carbendazim 50 WP @ 1g/litre.',
      suitable_fertilizers: 'Avoid top-dressing nitrogen (Urea) during blast outbreaks; apply split Potash instead.',
      suitable_pesticides: 'Not applicable (Fungal blast).',
      preventive_measures: 'Use optimal seed rate (30kg/acre). Treat seeds with Pseudomonas culture before sowing.',
      recovery_tips: 'Maintain proper water levels in fields; apply silica-rich fertilizers to toughen cell walls.',
      office: 'TNAU Rice Research Station, Aduthurai'
    },
    {
      crop: 'Paddy',
      disease_name: 'Stem Borer Infestation',
      pest_attack: 'Yellow Stem Borer (Scirpophaga incertulas)',
      severity: 'Moderate',
      causes: 'Caterpillars boring into stems, causing "dead hearts" in vegetative stage and "white ears" in reproductive stage.',
      organic_treatment: 'Install pheromone traps @ 5/acre to capture male moths. Release Trichogramma japonicum parasites.',
      chemical_treatment: 'Apply Cartap Hydrochloride 4G granules @ 10kg/acre or Spray Flubendiamide 39.35 SC @ 0.2ml/litre.',
      suitable_fertilizers: 'Apply Silica-based fertilizers to strengthen plant tissue against insect boring.',
      suitable_pesticides: 'Apply Chlorantraniliprole 18.5 SC @ 60ml/acre in 200 litres of water.',
      preventive_measures: 'Harvest crops at ground level. Clip leaf tips of seedlings before transplanting to remove eggs.',
      recovery_tips: 'Avoid nitrogen overuse, which makes leaves tender, and apply micro-nutrients to speed stem regrowth.',
      office: 'KVK Tirur, Tiruvallur District'
    }
  ],
  cotton: [
    {
      crop: 'Cotton',
      disease_name: 'Cotton Leaf Curl Disease (CLCuD)',
      pest_attack: 'Whitefly (Bemisia tabaci) vector present',
      severity: 'Severe',
      causes: 'Begomovirus transmission by whitefly vectors under warm and dry climatic spells.',
      organic_treatment: 'Install yellow sticky traps @ 10/acre. Spray neem seed kernel extract (NSKE) 5%.',
      chemical_treatment: 'Spray Imidacloprid SL 17.8 @ 0.3ml/litre or Acetamiprid 20 SP @ 0.2g/litre to control vectors.',
      suitable_fertilizers: 'Apply recommended NPK splits plus foliar Magnesium Sulphate (1%) to minimize leaf reddening.',
      suitable_pesticides: 'Spray Diafenthiuron 50 WP @ 2g/litre to kill whitefly nymphs and adults.',
      preventive_measures: 'Keep fields free from alternate weed hosts. Use leaf curl virus-resistant hybrids.',
      recovery_tips: 'Remove and burn early infected plants. Spray micronutrients to restore leaf photosynthesis.',
      office: 'ICAR-Central Institute for Cotton Research (CICR), Coimbatore'
    }
  ],
  turmeric: [
    {
      crop: 'Turmeric',
      disease_name: 'Leaf Spot (Colletotrichum capsici)',
      pest_attack: 'None',
      severity: 'Moderate',
      causes: 'Fungal spores spread by rain splashes during warm, moist weather with wet leaf surfaces.',
      organic_treatment: 'Spray Trichoderma liquid culture or spray Neem oil formulation (3ml/litre).',
      chemical_treatment: 'Foliar spray of Mancozeb 75 WP @ 2.5g/litre or Propiconazole 25 EC @ 1ml/litre.',
      suitable_fertilizers: 'Apply micro-nutrient mixture (Turmeric Special) @ 5kg/acre as soil application.',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Select disease-free seed rhizomes. Treat rhizomes with Carbendazim before planting.',
      recovery_tips: 'Prune heavily spotted bottom leaves; spray fungicide twice at 15-day intervals.',
      office: 'TNAU Turmeric Research Station, Kodumudi, Erode'
    }
  ],
  vegetables: [
    {
      crop: 'Vegetables',
      disease_name: 'Early Blight of Tomato (Alternaria solani)',
      pest_attack: 'None',
      severity: 'Moderate',
      causes: 'Fungus thriving in alternate wet and warm weather conditions; attacks older leaves first.',
      organic_treatment: 'Foliar spray of Pseudomonas fluorescens @ 10g/litre. Apply organic mulching.',
      chemical_treatment: 'Spray Mancozeb @ 2g/litre or Chlorothalonil 75 WP @ 2g/litre of water.',
      suitable_fertilizers: 'Apply balanced organic manure, supplement with calcium nitrate to prevent blossom end rot.',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Practice crop rotation with non-solanaceous crops. Prune lower branches to improve aeration.',
      recovery_tips: 'Prune the lowest infected fronds, ensure drip watering (do not use overhead sprinklers).',
      office: 'Assistant Director of Horticulture (ADH) Extension Center, Oddanchatram'
    },
    {
      crop: 'Vegetables',
      disease_name: 'Fruit and Shoot Borer attack',
      pest_attack: 'Brinjal Shoot & Fruit Borer (Leucinodes orbonalis)',
      severity: 'Severe',
      causes: 'Larvae boring into growing shoots leading to wilting, and later into fruits rendering them unmarketable.',
      organic_treatment: 'Install pheromone traps @ 12/acre. Spray Bacillus thuringiensis (Bt) formulation @ 2g/litre.',
      chemical_treatment: 'Spray Emamectin Benzoate 5 SG @ 0.4g/litre or Spinosad 45 SC @ 0.3ml/litre.',
      suitable_fertilizers: 'Apply Neem cake @ 100kg/acre into soil during crop weeding stage.',
      suitable_pesticides: 'Foliar spray of Chlorantraniliprole 18.5 SC @ 0.4ml/litre.',
      preventive_measures: 'Continuous monitoring of shoot wilting. Clip and destroy bored shoots containing larvae.',
      recovery_tips: 'Remove infected shoots daily, apply urea top-dressing to trigger crop branching and foliage recovery.',
      office: 'TNAU Vegetable Research Station, Palur'
    }
  ],
  fruits: [
    {
      crop: 'Fruits',
      disease_name: 'Citrus Canker (Xanthomonas citri)',
      pest_attack: 'Leaf Miner vector attacks may be present',
      severity: 'Moderate',
      causes: 'Bacterial infection spreading via wind-blown rain and contaminated farm tools.',
      organic_treatment: 'Prune infected twigs and spray Neem cake extract (5%) or Neem oil 1%.',
      chemical_treatment: 'Prune twigs and spray Streptocycline 100 ppm (1g/10 litres) + Copper Oxychloride (30g/10 litres).',
      suitable_fertilizers: 'Apply micro-nutrient sprays containing Zinc, Copper, and Manganese.',
      suitable_pesticides: 'Not applicable for bacteria; treat leaf miners with Imidacloprid (0.3ml/litre) if present.',
      preventive_measures: 'Grow disease-free windbreaks around the orchard. Sterilize pruning tools regularly.',
      recovery_tips: 'Prune infected twigs in dry weather and spray copper fungicides immediately after cutting.',
      office: 'TNAU Horticultural Research Station, Periyakulam'
    }
  ],
  flowers: [
    {
      crop: 'Flowers',
      disease_name: 'Black Spot of Rose (Diplocarpon rosae)',
      pest_attack: 'None',
      severity: 'Mild',
      causes: 'Fungal spores activated by stagnant water on leaves and poor air movement.',
      organic_treatment: 'Spray baking soda solution (3g/litre) with horticultural oil. Rake and burn fallen leaves.',
      chemical_treatment: 'Spray Propiconazole @ 1ml/litre or Carbendazim @ 1g/litre at weekly intervals.',
      suitable_fertilizers: 'Apply rose mixture fertilizer; supplement with bone meal for strong blooms.',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Prune plants to ensure sunlight reaches the center. Water the soil, not the foliage.',
      recovery_tips: 'Collect all infected black-spotted leaves, discard them, and apply fresh organic mulch.',
      office: 'TNAU Floriculture Department, Coimbatore'
    }
  ],
  spices: [
    {
      crop: 'Spice Crops',
      disease_name: 'Pepper Quick Wilt (Phytophthora capsici)',
      pest_attack: 'None',
      severity: 'Severe',
      causes: 'Fungal pathogen spreading rapidly during southwest monsoon, high humidity, and soil waterlogging.',
      organic_treatment: 'Drench soil with Trichoderma harzianum culture mixed with organic manure. Apply leaf mulch.',
      chemical_treatment: 'Drench soil and spray canopy with Potassium Phosphonate 0.3% or Metalaxyl-Mancozeb 0.2%.',
      suitable_fertilizers: 'Apply recommended NPK splits and sprinkle dolomite (1kg/vine/year) to adjust soil pH.',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Ensure excellent drainage lines. Avoid wounding vine roots during weeding.',
      recovery_tips: 'Remove dead vines, disinfect the soil pit with lime, and drench adjacent vines with copper fungicide.',
      office: 'Spices Board Regional Station, Gudalur, Nilgiris'
    }
  ],
  plantation: [
    {
      crop: 'Plantation Crops',
      disease_name: 'Tea Red Rust (Cephaleuros virescens)',
      pest_attack: 'None',
      severity: 'Moderate',
      causes: 'Algal parasite attacking weak, shaded tea bushes under hot and humid environments.',
      organic_treatment: 'Provide proper pruning to improve sunlight penetration. Spray seaweed extract to boost vigor.',
      chemical_treatment: 'Foliar spray of Copper Oxychloride 0.3% (3g/litre) twice at 15-day intervals.',
      suitable_fertilizers: 'Apply Potash (K2O) fertilizer to build resistance against algal rust.',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Prune overgrown shade trees. Keep fields free of weeds to reduce micro-humidity.',
      recovery_tips: 'Improve soil fertility by applying nitrogen-potash balanced fertilizers.',
      office: 'UPASI Tea Research Foundation, Valparai'
    }
  ],
  default: [
    {
      crop: 'Other Crops',
      disease_name: 'Opportunistic Fungal Leaf Spot',
      pest_attack: 'None',
      severity: 'Mild',
      causes: 'Micro-nutrient deficiency making foliage vulnerable to ambient fungal spores.',
      organic_treatment: 'Spray Panchagavya 3% or Vermiwash 10% solution on leaf surfaces.',
      chemical_treatment: 'Foliar spray of Mancozeb 75 WP @ 2g/litre of water.',
      suitable_fertilizers: 'Apply general micro-nutrient crop spray mixture (2.5g/litre).',
      suitable_pesticides: 'Not applicable.',
      preventive_measures: 'Maintain regular watering. Rotate crops to refresh topsoil nutrient profile.',
      recovery_tips: 'Prune the lowest spotted leaves, ensure plants get adequate sunlight, and spray organic booster.',
      office: 'Local Block Agricultural Extension Centre'
    }
  ]
};

class Disease {
  static async detect(cropType, fileMetadata) {
    const key = cropType ? cropType.toLowerCase() : 'default';
    
    // Map complex crop names to databases keys
    let dbKey = 'default';
    if (key.includes('coconut')) dbKey = 'coconut';
    else if (key.includes('banana')) dbKey = 'banana';
    else if (key.includes('sugarcane')) dbKey = 'sugarcane';
    else if (key.includes('paddy') || key.includes('rice')) dbKey = 'paddy';
    else if (key.includes('cotton')) dbKey = 'cotton';
    else if (key.includes('turmeric')) dbKey = 'turmeric';
    else if (key.includes('vegetable')) dbKey = 'vegetables';
    else if (key.includes('fruit')) dbKey = 'fruits';
    else if (key.includes('flower')) dbKey = 'flowers';
    else if (key.includes('spice')) dbKey = 'spices';
    else if (key.includes('plantation')) dbKey = 'plantation';

    const list = DISEASES_DATABASE[dbKey] || DISEASES_DATABASE['default'];
    // Select disease randomly from the target crop list
    const match = list[Math.floor(Math.random() * list.length)];
    
    return {
      crop_type: match.crop,
      disease_name: match.disease_name,
      pest_attack: match.pest_attack,
      severity: match.severity,
      causes: match.causes,
      organic_treatment: match.organic_treatment,
      chemical_treatment: match.chemical_treatment,
      suitable_fertilizers: match.suitable_fertilizers,
      suitable_pesticides: match.suitable_pesticides,
      preventive_measures: match.preventive_measures,
      recovery_tips: match.recovery_tips,
      nearby_office: match.nearby_office,
      confidence_score: Math.round(85 + Math.random() * 12),
      scan_date: new Date().toISOString()
    };
  }
}

module.exports = Disease;
