import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Sprout, Award, FileSpreadsheet, PlusCircle, CheckCircle, HelpCircle, 
  BookOpen, ChevronRight, Droplet, Sun, ArrowRight, ShieldCheck, 
  MapPin, Settings, HelpCircle as HelpIcon, Cpu
} from 'lucide-react';
import predictionService from '../services/predictionService';

const CropManagement = () => {
  const { t, language } = useAuth();
  
  const [activeSubTab, setActiveSubTab] = useState('wizard'); // 'wizard', 'guides', 'allied', 'precision'
  
  // Wizard input parameters
  const [params, setParams] = useState({
    district: 'Coimbatore',
    soilType: 'Red soil',
    waterSource: 'Open Well',
    season: 'Kharif'
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState('');

  // Selected guide crop state
  const [selectedGuideCrop, setSelectedGuideCrop] = useState('coconut');

  const districtsList = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 
    'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur', 
    'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 
    'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 
    'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 
    'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 
    'Viluppuram', 'Virudhunagar'
  ];

  const handleInputChange = (e) => {
    setParams({
      ...params,
      [e.target.name]: e.target.value
    });
  };

  const handleRecommend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSaveSuccess('');
    setRecommendations([]);

    try {
      const res = await predictionService.recommendCrops(params);
      if (res.success) {
        setRecommendations(res.recommendations);
      } else {
        setError(res.message || 'Error generating recommendations.');
      }
    } catch (err) {
      setError('Connection failure.');
    }
    setLoading(false);
  };

  const handleSavePrediction = async (crop) => {
    setSaveSuccess('');
    try {
      const res = await predictionService.savePrediction({
        cropId: crop.id,
        predictedYield: crop.expected_yield,
        estimatedProfit: crop.expected_profit,
        confidenceScore: crop.match_score
      });
      if (res.success) {
        setSaveSuccess(`Successfully added ${crop.name} suggestion to your crop history.`);
      }
    } catch (err) {
      alert('Must be logged in as a Farmer to save history.');
    }
  };

  const lbl = (en, ta, hi) => language === 'ta' ? ta : language === 'hi' ? hi : en;

  // Static Cultivation Guides Database
  const cropGuides = {
    coconut: {
      title: 'Coconut (தென்னை / नारियल)',
      soils: 'Sandy loams, alluvial, red loamy soils with good drainage (pH 5.2 - 8.0).',
      seeds: 'Select seed nuts from middle-aged palms yielding >100 nuts/year. Sow vertically or horizontally in nursery beds with 7.5cm spacing.',
      fertilizer: 'Apply 560g N, 320g P, and 1200g K per palm per year. Apply in two equal splits: June-July and October-November.',
      irrigation: 'Drip irrigation: 30-40 litres/palm/day. Basin irrigation: once in 10-15 days based on moisture levels.',
      harvesting: 'Harvest once in 30-45 days. Tall varieties mature in 11-12 months for copra extraction.',
      selling: 'Sell at Erode, Kangeyam, or Pollachi wholesale copra markets. Modal price: ₹85 - ₹110 per kg for dry copra.'
    },
    banana: {
      title: 'Banana (வாழை / केला)',
      soils: 'Rich, well-drained loamy soils rich in organic matter. Optimal pH is 6.5 - 7.5.',
      seeds: 'Use sword suckers weighing 1.5 - 2.0 kg, or virus-free tissue-cultured plantlets. Pre-treat suckers with carbendazim.',
      fertilizer: 'Apply N:P:K at 110:35:330g per plant split into 5 doses at 30, 60, 90, 120, and 150 days after planting.',
      irrigation: 'Drip setup is highly recommended: 15-20 litres/plant/day depending on temperature growth stages.',
      harvesting: 'Harvest Bunches 11-13 months after planting when angles of fruits turn round and skin turns light green.',
      selling: 'Oddanchatram, Theni, or Tiruchirappalli banana auction yards. Modal price: ₹20 - ₹28 per kg depending on grade.'
    },
    sugarcane: {
      title: 'Sugarcane (கரும்பு / गन्ना)',
      soils: 'Deep rich loamy soils, clay loams. Responds well to soils with high water retention.',
      seeds: 'Use 75,000 double-budded setts per hectare from 8-10 month old healthy nursery crop.',
      fertilizer: 'Apply N:P:K at 112:30:48 kg/acre. Nitrogen split at 30, 60, and 90 days. Apply Potash in 2 splits.',
      irrigation: 'Irrigate at 10-day intervals during formative stage, and 15-day intervals during maturity phase.',
      harvesting: 'Harvest at 10-12 months when crop reaches maturity. Check brix hydrometer readings (>18%).',
      selling: 'Cooperative sugar mills (Erode, Salem, Cuddalore) or local jaggery manufacturers. Modal price: ₹3,100/ton.'
    },
    rice: {
      title: 'Rice / Paddy (நெல் / चावल)',
      soils: 'Clayey or clay loams with high water retention capacity. Responds well to organic clay soils.',
      seeds: 'Use 30 kg seeds per acre. Treat seeds with Pseudomonas fluorescens (10g/kg) and soak for 24 hours.',
      fertilizer: 'Apply N:P:K at 50:20:20 kg/acre. Apply N in 4 splits (basal, tillering, panicle initiation, heading).',
      irrigation: 'Maintain 2-5cm standing water from transplanting until 10 days before harvesting.',
      harvesting: 'Harvest when 90% of grains in panicle turn straw-colored and moisture drops to 18-20%.',
      selling: 'Direct Purchase Centers (DPCs) of Civil Supplies Corporation, Tanjore/Trichy mandis. Modal price: ₹36/kg.'
    },
    cotton: {
      title: 'Cotton (பருத்தி / कपास)',
      soils: 'Deep black clayey soils (Black Cotton soil) or deep red loams with high soil depth.',
      seeds: 'Bt-Cotton seed rate: 1.5 - 2.0 kg/acre. Plant at 90cm x 60cm spacing.',
      fertilizer: 'Apply N:P:K at 48:24:24 kg/acre. Nitrogen split at basal, 30 days, and 45 days after sowing.',
      irrigation: 'Critical irrigation stages: flowering and boll development. Irrigate at 12-15 day intervals.',
      harvesting: 'Pick fully opened bolls during morning hours when dew has evaporated. Store in dry rooms.',
      selling: 'Coimbatore, Tiruppur, or Salem Cotton Market Committees. Modal price: ₹65 - ₹80 per kg.'
    },
    turmeric: {
      title: 'Turmeric (மஞ்சள் / हल्दी)',
      soils: 'Sandy loam or clayey loam soils with excellent drainage to prevent rhizome rot.',
      seeds: 'Use mother or primary rhizomes @ 1,000 kg/acre. Treat rhizomes with Carbendazim (0.1%) before planting.',
      fertilizer: 'Apply N:P:K at 50:120:45 kg/acre. Soil supplement with FeSO4 and ZnSO4 mixture.',
      irrigation: 'Drip lines are highly suited. Irrigate at 7-9 day intervals in loamy soils, and 12-day intervals in clay.',
      harvesting: 'Harvest 7-9 months after planting when leaves dry and turn yellow. Boil rhizomes within 2 days.',
      selling: 'Erode Turmeric Market Yard or Regulated Market. Modal price: ₹10,500/quintal.'
    },
    vegetables: {
      title: 'Vegetables (Tomato / Brinjal / Chilli)',
      soils: 'Sandy loam, silty loam soils with rich organic matter and pH 6.0 - 7.0.',
      seeds: 'Sow in protrays under shade-net. Transplant 30-35 day old seedlings to main field ridges.',
      fertilizer: 'Apply N:P:K @ 60:40:40 kg/acre. Supplemental Calcium Nitrate and Boron foliar spray during flowering.',
      irrigation: 'Drip lines with soil mulching. Keep soil moisture at 65% capacity.',
      harvesting: 'Pick ripe tomatoes twice a week. Harvest Chillies when fully green (fresh) or red (for drying).',
      selling: 'Oddanchatram vegetable market, Koyambedu wholesale market. Modal price: Tomato - ₹25-35/kg.'
    },
    fruits: {
      title: 'Fruits (Mango / Citrus / Grapes)',
      soils: 'Deep, well-drained loams. Mango grows well in red loamy soils; grapes prefer gravelly clay loams.',
      seeds: 'Use grafted saplings from registered nurseries. Plant in pits of 1m x 1m x 1m filled with compost.',
      fertilizer: 'Apply nitrogen-rich compost splits in pre-monsoon, potash-rich feeds during fruit set.',
      irrigation: 'Drip setup at the plant base: 40-60 litres/tree/day during fruit development stages.',
      harvesting: 'Mango: Harvest when fruit shoulder turns yellow. Grapes: Harvest complete bunches when sweet.',
      selling: 'Fruit wholesale markets (Salem for mangoes, Theni for grapes). Modal price: Mango - ₹60-80/kg.'
    }
  };

  // Allied Farming Static Data
  const alliedData = {
    dairy: {
      title: 'Dairy Farming (பால் பண்ணை)',
      practices: 'House cows in well-ventilated cross-ventilated sheds. Provide 30-40 litres of clean drinking water per cow daily. Maintain clean milking practices to prevent mastitis disease.',
      nutrition: 'Daily feed: 20-25 kg green fodder (Co-5 grass), 5-8 kg dry straw, and 1 kg concentrate feed per 2.5 litres of milk yield. Supplement with mineral mixtures.',
      breeds: 'Recommended milk breeds: Holstein Friesian (HF) cross, Jersey cross, Murrah Buffaloes.'
    },
    poultry: {
      title: 'Poultry Farming (கோழி வளர்ப்பு)',
      practices: 'Maintain deep litter or cage systems with dry wood shavings as litter. Ensure strict biosecurity to prevent Ranikhet (Newcastle) and Bird Flu diseases.',
      nutrition: 'Provide high-quality starter, grower, and finisher crumbles containing balanced maize, soya, and shell grit calcium.',
      breeds: 'Broilers: Cobb 400, Ross. Layers: BV 300. Native: Aseel, Kadaknath, Gramapriya.'
    },
    fisheries: {
      title: 'Inland Fisheries (மீன் வளர்ப்பு)',
      practices: 'Excavate farm ponds of 1-meter depth. Maintain pH of water at 7.5 - 8.2 and dissolved oxygen >5 ppm. Net weekly to check growth.',
      nutrition: 'Feed sinking pellet feeds (28-32% protein) at 2-3% of fish body weight daily in two splits.',
      breeds: 'Carp species (Catla, Rohu, Mrigal), Tilapia, Pangasius, and Freshwater Prawns.'
    }
  };

  // Precision and Organic Farming Data
  const precisionData = {
    organic: {
      title: 'Organic Farming & Bio-Inputs',
      inputs: [
        { name: 'Panchagavya', recipe: 'Mix Cow dung, cow urine, milk, curd, ghee, sugarcane juice, coconut water, banana, and toddy. Ferment for 21 days. Spray at 3% concentration.', purpose: 'Growth promoter and pest repeller.' },
        { name: 'Jeevamirtham', recipe: 'Mix 10kg cow dung + 10L cow urine + 2kg jaggery + 2kg pulse flour + handful soil in 200L water. Ferment for 7 days.', purpose: 'Enriches soil micro-flora during irrigation.' },
        { name: 'Vermicompost', recipe: 'Decompose crop residues and cow dung using earthworms (Eisenia fetida) in shaded pits for 60 days.', purpose: 'Rich organic source of NPK.' }
      ]
    },
    precision: {
      title: 'Precision Agriculture & Smart Irrigation',
      techs: [
        { name: 'Soil Moisture Sensors', desc: 'IoT sensors inserted at root zone. Transmit volumetric water content to prevent over-watering.', trigger: 'Run drip when moisture drops below 22%.' },
        { name: 'Automated Drip Scheduling', desc: 'Solenoid valves controlled via farm dashboards to irrigate during cool early morning hours.', trigger: 'Reduces water use by 40%.' },
        { name: 'NPK Telemetry Probes', desc: 'Spectral sensors detecting soil nitrogen, phosphate, potash levels to schedule precision fertilizer dosing.', trigger: 'Prevents excess nitrogen runoffs.' }
      ]
    }
  };

  return (
    <div className="container-fluid py-4">
      {/* Page Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <Sprout size={36} className="text-success" />
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>
            {lbl('AI Crop & Farm Operations Hub', 'ஏஐ பயிர் & பண்ணை மேலாண்மை', 'एआई फसल और खेत प्रबंधन')}
          </h2>
          <p className="text-secondary small mb-0">
            {lbl('AI crop recommendations, crop cultivation guides, livestock rearing & precision agriculture', 'பயிர் பரிந்துரைகள், சாகுபடி முறைகள், கால்நடை வளர்ப்பு & துல்லிய விவசாயம்', 'फसल सिफारिशें, खेती के तरीके, पशुपालन और सटीक खेती')}
          </p>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="d-flex flex-wrap gap-2 mb-4 border-bottom border-secondary border-opacity-10 pb-3">
        {[
          { id: 'wizard', label: lbl('AI Recommendation Wizard', 'பயிர் பரிந்துரை கால்குலேட்டர்', 'फसल सिफारिश कैलक्यूलेटर') },
          { id: 'guides', label: lbl('Crop Cultivation Guides (A-Z)', 'பயிர் சாகுபடி வழிகாட்டி', 'फसल खेती गाइड') },
          { id: 'allied', label: lbl('Allied Farming & Livestock', 'கால்நடை & துணை விவசாயம்', 'पशुधन और संबद्ध खेती') },
          { id: 'precision', label: lbl('Precision & Organic Farming', 'துல்லிய & இயற்கை விவசாயம்', 'सटीक और जैविक खेती') }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`btn btn-sm px-4 py-2 rounded-3 transition-all ${activeSubTab === tab.id ? 'btn-success' : 'btn-outline-secondary'}`}
            style={{ fontSize: '13px' }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SUBTAB 1: RECOMMENDATION WIZARD */}
      {activeSubTab === 'wizard' && (
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="glass-panel p-4">
              <h5 className="fw-bold mb-3 text-white">{lbl('Land Parameters', 'நில அளவுருக்கள்', 'भूमि पैरामीटर')}</h5>
              <form onSubmit={handleRecommend}>
                <div className="mb-3">
                  <label className="form-label text-secondary small">{t('district')}</label>
                  <select name="district" value={params.district} onChange={handleInputChange} className="form-select glass-input shadow-none">
                    {districtsList.map(d => (
                      <option key={d} value={d} className="bg-dark text-white">{d}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label text-secondary small">{t('soil_type')}</label>
                  <select name="soilType" value={params.soilType} onChange={handleInputChange} className="form-select glass-input shadow-none">
                    <option value="Red soil" className="bg-dark text-white">Red Soil</option>
                    <option value="Black soil" className="bg-dark text-white">Black Soil</option>
                    <option value="Alluvial soil" className="bg-dark text-white">Alluvial Soil</option>
                    <option value="Clayey loam" className="bg-dark text-white">Clayey Loam</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label text-secondary small">{t('water_source')}</label>
                  <select name="waterSource" value={params.waterSource} onChange={handleInputChange} className="form-select glass-input shadow-none">
                    <option value="Open Well" className="bg-dark text-white">Open Well</option>
                    <option value="Borewell" className="bg-dark text-white">Borewell</option>
                    <option value="Canal Irrigation" className="bg-dark text-white">Canal Irrigation</option>
                    <option value="Rainfed" className="bg-dark text-white">Rainfed</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label text-secondary small">{t('season')}</label>
                  <select name="season" value={params.season} onChange={handleInputChange} className="form-select glass-input shadow-none">
                    <option value="Kharif" className="bg-dark text-white">Kharif</option>
                    <option value="Rabi" className="bg-dark text-white">Rabi</option>
                    <option value="Zaid" className="bg-dark text-white">Zaid</option>
                    <option value="Year-round" className="bg-dark text-white">Year-Round</option>
                  </select>
                </div>

                <button type="submit" disabled={loading} className="btn btn-glass w-100 py-3">
                  {loading ? lbl('Analyzing Soil & Climate...', 'பகுப்பாய்வு செய்கிறது...', 'विश्लेषण कर रहा है...') : t('recommend')}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-8">
            {saveSuccess && (
              <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-2 px-3 mb-4">
                {saveSuccess}
              </div>
            )}
            
            {error && (
              <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4">
                {error}
              </div>
            )}

            {recommendations.length > 0 ? (
              <div className="row g-3">
                {recommendations.map(crop => (
                  <div key={crop.id} className="col-md-6">
                    <div className="glass-panel p-4 h-100 d-flex flex-column glass-panel-hover" style={{ borderLeft: `4px solid ${crop.match_score > 80 ? '#10b981' : '#f59e0b'}` }}>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="fw-bold text-white mb-0">{crop.name}</h5>
                        <span className="badge bg-success bg-opacity-10 text-success font-monospace" style={{ fontSize: '12px' }}>
                          {crop.match_score}% Match
                        </span>
                      </div>

                      <div className="text-secondary small mb-3">
                        <span>Season: <strong>{crop.season}</strong></span>
                        <span className="mx-2">•</span>
                        <span>Duration: <strong>{crop.duration} Days</strong></span>
                      </div>

                      <div className="p-3 rounded-3 mb-3" style={{ background: 'rgba(0,0,0,0.1)' }}>
                        <div className="d-flex justify-content-between text-secondary" style={{ fontSize: '13px' }}>
                          <span>Estimated Cost:</span>
                          <span className="text-white">₹{crop.investment_per_acre.toLocaleString()}/Acre</span>
                        </div>
                        <div className="d-flex justify-content-between text-secondary mt-1" style={{ fontSize: '13px' }}>
                          <span>Predicted Yield:</span>
                          <span className="text-white">{crop.expected_yield} Tons/Acre</span>
                        </div>
                        <div className="d-flex justify-content-between text-success fw-bold mt-1" style={{ fontSize: '13px' }}>
                          <span>Expected Profit:</span>
                          <span>₹{crop.expected_profit.toLocaleString()}/Acre</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="text-secondary small mb-1 fw-bold">Compatibility Factors:</div>
                        {crop.suitability_reasons.map((r, i) => (
                          <div key={i} className="text-secondary small d-flex align-items-start gap-1 mb-1">
                            <span className="text-success font-monospace">✓</span>
                            <span>{r}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto d-flex justify-content-between align-items-center pt-3 border-top border-secondary border-opacity-10">
                        <span className={`badge ${crop.export_opportunity ? 'bg-success' : 'bg-secondary'} bg-opacity-10`} style={{ color: crop.export_opportunity ? '#10b981' : '#9ca3af' }}>
                          {crop.export_opportunity ? 'Export Opportunity' : 'Domestic Market'}
                        </span>
                        <button onClick={() => handleSavePrediction(crop)} className="btn btn-outline-success btn-sm d-flex align-items-center gap-1">
                          <PlusCircle size={14} />
                          <span>Save history</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-panel p-5 text-center d-flex flex-column align-items-center justify-content-center h-100" style={{ minHeight: '350px' }}>
                <Sprout size={48} className="text-secondary mb-3" />
                <h5 className="text-white fw-bold">{lbl('Awaiting environmental inputs', 'அளவீடுகளை உள்ளிடவும்', 'पर्यावरणीय इनपुट की प्रतीक्षा है')}</h5>
                <p className="text-secondary small px-5">
                  Select parameters like Soil type, water source, and season on the left, then click recommend to run AI diagnostics.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: CROP CULTIVATION GUIDES */}
      {activeSubTab === 'guides' && (
        <div className="row g-4">
          {/* Crop Guide Sidebar List */}
          <div className="col-lg-3">
            <div className="glass-panel p-3 d-flex flex-column gap-1">
              <h6 className="text-secondary small fw-bold px-2 mb-3">{lbl('Select Crop Guide', 'பயிர் கையேட்டைத் தேர்ந்தெடு', 'फसल गाइड चुनें')}</h6>
              {Object.keys(cropGuides).map(key => (
                <button
                  key={key}
                  onClick={() => setSelectedGuideCrop(key)}
                  className={`btn btn-sm text-start py-2.5 px-3 rounded-3 d-flex align-items-center justify-content-between transition-all ${selectedGuideCrop === key ? 'btn-success text-white' : 'btn-outline-secondary'}`}
                  style={{ fontSize: '13px' }}
                >
                  <span>{cropGuides[key].title.split(' ')[0]}</span>
                  <ChevronRight size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Cultivation Guide Panel */}
          <div className="col-lg-9">
            {selectedGuideCrop && cropGuides[selectedGuideCrop] && (
              <div className="glass-panel p-4">
                <div className="border-bottom border-secondary border-opacity-10 pb-3 mb-4">
                  <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 font-monospace mb-2 text-uppercase">A to Z Cultivation Dossier</span>
                  <h4 className="fw-bold text-white mb-1">{cropGuides[selectedGuideCrop].title}</h4>
                  <p className="text-secondary small mb-0">Official agronomy timelines, fertilizer doses, and target wholesale markets in Tamil Nadu.</p>
                </div>

                <div className="row g-4">
                  {[
                    { title: lbl('Soil & Climate Suitability', 'மண் மற்றும் காலநிலை தகுதி', 'मिट्टी और जलवायु उपयुक्तता'), desc: cropGuides[selectedGuideCrop].soils, icon: Sun },
                    { title: lbl('Seed Selection & Sowing', 'விதை தேர்வு மற்றும் விதைப்பு', 'बीज चयन और बुवाई'), desc: cropGuides[selectedGuideCrop].seeds, icon: Sprout },
                    { title: lbl('Fertilizer Recommendations & Timelines', 'உர பரிந்துரைகள் & கால அளவு', 'उर्वरक सिफारिशें और समयरेखा'), desc: cropGuides[selectedGuideCrop].fertilizer, icon: Award },
                    { title: lbl('Irrigation & Water Management', 'நீர் மேலாண்மை & நீர்ப்பாசனம்', 'सिंचाई और जल प्रबंधन'), desc: cropGuides[selectedGuideCrop].irrigation, icon: Droplet },
                    { title: lbl('Harvesting Timeline & Quality Metrics', 'அறுவடை முறைகள் & அளவீடுகள்', 'कटाई समयरेखा और गुणवत्ता पैरामीटर'), desc: cropGuides[selectedGuideCrop].harvesting, icon: ShieldCheck },
                    { title: lbl('Mandi Prices & Selling Hubs', 'சந்தை விலைகள் & விற்பனை மையங்கள்', 'मंडी दरें और बिक्री केंद्र'), desc: cropGuides[selectedGuideCrop].selling, icon: MapPin }
                  ].map((sec, i) => {
                    const Icon = sec.icon;
                    return (
                      <div key={i} className="col-md-6">
                        <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                          <h6 className="text-success fw-bold mb-2 font-semibold d-flex align-items-center gap-2" style={{ fontSize: '14px' }}>
                            <Icon size={16} className="text-success" />
                            <span>{sec.title}</span>
                          </h6>
                          <p className="text-secondary small mb-0" style={{ lineHeight: '1.6' }}>{sec.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 3: ALLIED FARMING & LIVESTOCK */}
      {activeSubTab === 'allied' && (
        <div className="row g-4">
          {Object.keys(alliedData).map(key => (
            <div key={key} className="col-lg-4">
              <div className="glass-panel p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold text-white mb-3 border-bottom border-secondary border-opacity-10 pb-2">{alliedData[key].title}</h5>
                  
                  <div className="mb-3">
                    <h6 className="text-success fw-bold small mb-1">{lbl('Daily Rearing Practices', 'வளர்ப்பு முறைகள்', 'दैनिक पालन प्रथाएं')}</h6>
                    <p className="text-secondary small mb-0">{alliedData[key].practices}</p>
                  </div>

                  <div className="mb-3">
                    <h6 className="text-success fw-bold small mb-1">{lbl('Nutrition & Feeding Rates', 'உணவு & ஊட்டச்சத்து', 'पोषण और दूध/चारा दरें')}</h6>
                    <p className="text-secondary small mb-0">{alliedData[key].nutrition}</p>
                  </div>

                  <div className="mb-3">
                    <h6 className="text-success fw-bold small mb-1">{lbl('Recommended Breeds', 'பரிந்துரைக்கப்படும் இனங்கள்', 'अनुशंसित नस्लें')}</h6>
                    <p className="text-secondary small mb-0">{alliedData[key].breeds}</p>
                  </div>
                </div>
                
                <a href="https://www.agritech.tnau.ac.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-glass text-center w-100 mt-3">
                  {lbl('Download Rearing Guide PDF', 'கையேடு பதிவிறக்க', 'गाइड पीडीएफ डाउनलोड करें')}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 4: PRECISION & ORGANIC FARMING */}
      {activeSubTab === 'precision' && (
        <div className="row g-4">
          {/* Organic Section */}
          <div className="col-lg-6">
            <div className="glass-panel p-4">
              <h5 className="fw-bold text-white mb-3 border-bottom border-secondary border-opacity-10 pb-2">{precisionData.organic.title}</h5>
              <div className="d-flex flex-column gap-3">
                {precisionData.organic.inputs.map((input, idx) => (
                  <div key={idx} className="p-3 rounded-4" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <h6 className="text-success fw-bold mb-0">{input.name}</h6>
                      <span className="badge bg-success bg-opacity-10 text-success" style={{ fontSize: '10px' }}>{input.purpose}</span>
                    </div>
                    <p className="text-secondary small mb-0 mt-2">{input.recipe}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Precision IoT Section */}
          <div className="col-lg-6">
            <div className="glass-panel p-4">
              <h5 className="fw-bold text-white mb-3 border-bottom border-secondary border-opacity-10 pb-2">{precisionData.precision.title}</h5>
              <div className="d-flex flex-column gap-3">
                {precisionData.precision.techs.map((tech, idx) => (
                  <div key={idx} className="p-3 rounded-4" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <h6 className="text-white fw-bold mb-0">{tech.name}</h6>
                      <span className="badge bg-primary bg-opacity-10 text-primary" style={{ fontSize: '10px' }}>IoT Trigger</span>
                    </div>
                    <p className="text-secondary small mb-0 mt-2">{tech.desc}</p>
                    <small className="text-success fw-bold d-block mt-2" style={{ fontSize: '11px' }}>
                      <strong>Activation Condition:</strong> {tech.trigger}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CropManagement;
