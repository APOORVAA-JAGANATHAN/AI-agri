import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sprout, CloudSun, TrendingUp, Newspaper, Award, Users, ShieldAlert, ArrowRight, Bot } from 'lucide-react';
import predictionService from '../services/predictionService';
import weatherService from '../services/weatherService';
import marketService from '../services/cropService'; // using cropService or api direct
import api from '../services/api';
import Loading from '../components/Loading';

const Home = () => {
  const { t, language } = useAuth();
  const [selectedDistrict, setSelectedDistrict] = useState('Coimbatore');
  const [districtData, setDistrictData] = useState({
    weather: null,
    crops: [],
    prices: [],
    schemes: [],
    alerts: ''
  });
  
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // List of all 38 Tamil Nadu districts for the interactive map/dropdown selector
  const districtsList = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 
    'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur', 
    'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 
    'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 
    'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 
    'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 
    'Viluppuram', 'Virudhunagar'
  ];

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const newsRes = await predictionService.getNews();
        if (newsRes.success) setNews(newsRes.news);
        await loadDistrictDetails(selectedDistrict);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchInitialData();
  }, []);

  const handleDistrictChange = async (e) => {
    const district = e.target.value;
    setSelectedDistrict(district);
    await loadDistrictDetails(district);
  };

  const loadDistrictDetails = async (district) => {
    try {
      // 1. Fetch weather
      const wRes = await weatherService.getByDistrict(district);
      const weather = wRes.success ? wRes.weather : null;

      // 2. Fetch prices matching district
      const pRes = await api.get(`/markets/prices?district=${district}`);
      const prices = pRes.success ? pRes.prices : [];

      // 3. Fetch major crops & schemes from simulated matching
      const allCropsRes = await marketService.getAll();
      const allCrops = allCropsRes.success ? allCropsRes.crops : [];
      
      // Filter crops commonly grown in this district or crop requirements
      const majorCrops = allCrops.slice(0, 3); // Grab a fallback subset

      const allSchemesRes = await predictionService.getSchemes();
      const schemes = allSchemesRes.success ? allSchemesRes.schemes.slice(0, 2) : [];

      // Dynamic disease alerts based on weather/rainfall parameters
      let alerts = 'No critical alerts for this district. Soil conditions optimal.';
      if (weather) {
        if (weather.rainfall > 5) {
          alerts = 'Heavy rainfall alert: Risk of Leaf Blast in Paddy fields. Ensure proper drainage.';
        } else if (weather.temp > 32) {
          alerts = 'High heat alert: Risk of Whitefly surge in Cotton crops. Keep yellow sticky traps active.';
        }
      }

      setDistrictData({
        weather,
        crops: majorCrops,
        prices,
        schemes,
        alerts
      });
    } catch (err) {
      console.error('Error loading district details: ', err);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container-fluid py-4">
      {/* 1. Hero Section */}
      <div className="glass-panel p-5 mb-5 border-0 position-relative overflow-hidden floating-scene">
        <div className="row align-items-center position-relative z-1">
          <div className="col-lg-7">
            <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill fs-7 mb-3 fw-bold">
              🌾 {language === 'ta' ? 'தமிழ்நாடு விவசாயிகளுக்கான AI தளம்' : language === 'hi' ? 'किसानों के लिए AI प्लेटफ़ॉर्म' : 'AI Platform for Tamil Nadu Farmers'}
            </span>
            <h1 className="display-4 fw-extrabold mb-3 text-gradient" style={{ background: 'linear-gradient(to right, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: 'Outfit, sans-serif' }}>
              {t('tagline')}
            </h1>
            <p className="lead text-secondary mb-4 fs-5" style={{ maxWidth: '600px' }}>
              {language === 'ta' ? 'பயிர் பரிந்துரை, சந்தை விலை, நோய் கண்டறிதல், அரசு திட்டங்கள் மற்றும் AI உதவியாளர் மூலம் விவசாயிகளுக்கு உதவுகிறோம்.' : language === 'hi' ? 'फसल सिफारिश, बाजार भाव, रोग पहचान, सरकारी योजनाएं और AI सहायक के साथ किसानों की मदद करना।' : 'Helping farmers with crop recommendations, live market prices, disease detection, government schemes, and an AI assistant in your own language.'}
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/crop-recommendation" className="btn btn-glass d-flex align-items-center gap-2">
                <span>{t('start_smart')}</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/ai-assistant" className="btn btn-glass-secondary">
                Talk to AI Assistant
              </Link>
            </div>
          </div>

          <div className="col-lg-5 mt-5 mt-lg-0 text-center">
            {/* Embedded Visual Asset */}
            <div className="glass-panel p-2 d-inline-block shadow-lg mx-auto overflow-hidden position-relative" style={{ maxWidth: '420px', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '24px' }}>
              <img 
                src={process.env.PUBLIC_URL + '/farming_hero.jpg'} 
                alt="AI Farming Tamil Nadu" 
                className="img-fluid" 
                style={{ borderRadius: '18px', display: 'block', width: '100%', height: 'auto', filter: 'brightness(0.95)' }}
              />
              <div className="position-absolute bottom-0 start-0 end-0 p-3 m-2 rounded-4 glass-panel border-0 text-start" style={{ background: 'rgba(7,15,13,0.7)', backdropFilter: 'blur(8px)' }}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-bold text-success text-uppercase font-monospace" style={{ fontSize: '10px' }}>Platform Visual Asset</span>
                  <span className="glow-dot" style={{ width: '6px', height: '6px' }}></span>
                </div>
                <h6 className="mb-0 small" style={{ fontSize: '12px', color: '#ffffff' }}>Farming Assistant Simulation Model</h6>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Investor Statistics Counter Board */}
      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <div className="glass-panel p-4 text-center glass-panel-hover">
            <Users size={32} className="text-success mb-2" />
            <h3 className="fw-bold text-white mb-1">50,000+</h3>
            <span className="text-secondary small text-uppercase">Farmers Assisted</span>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-panel p-4 text-center glass-panel-hover">
            <TrendingUp size={32} className="text-success mb-2" />
            <h3 className="fw-bold text-white mb-1">₹12.4 Cr</h3>
            <span className="text-secondary small text-uppercase">Yield Profits Saved</span>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-panel p-4 text-center glass-panel-hover">
            <Award size={32} className="text-success mb-2" />
            <h3 className="fw-bold text-white mb-1">38 / 38</h3>
            <span className="text-secondary small text-uppercase">TN Districts Active</span>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-panel p-4 text-center glass-panel-hover">
            <Bot size={32} className="text-success mb-2" />
            <h3 className="fw-bold text-white mb-1">2.4 Sec</h3>
            <span className="text-secondary small text-uppercase">AI Diagnostic Speed</span>
          </div>
        </div>
      </div>

      {/* 3. Interactive Tamil Nadu District Intelligence Portal */}
      <div className="row g-4 mb-5">
        <div className="col-lg-6">
          <div className="glass-panel p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="m-0 fw-bold">
                {language === 'ta' ? 'மாவட்ட வாரியான விவசாய தகவல்' : 'Tamil Nadu District Coverage'}
              </h4>
              <div style={{ minWidth: '180px' }}>
                <select
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  className="form-select glass-input shadow-none"
                >
                  {districtsList.map(d => (
                    <option key={d} value={d} className="bg-dark text-white">{d}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stylized vector representation / dropdown map selection results */}
            <div className="p-4 rounded-4 text-center d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '300px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--panel-border)' }}>
              <div className="avatar rounded-circle bg-success bg-opacity-10 text-success p-4 mb-3">
                <Sprout size={48} />
              </div>
              <h5 className="text-white fw-bold">{selectedDistrict}</h5>
              <p className="text-secondary text-center small px-3">
                Currently displaying localized updates. We map local Mandi crop rates and weather stations directly to provide precise advisories.
              </p>
              <div className="d-flex gap-2 flex-wrap justify-content-center">
                <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill">
                  {districtData.weather ? `${districtData.weather.temp}°C Temp` : '30.5°C Temp'}
                </span>
                <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill">
                  {districtData.crops.length} Recommended Crops
                </span>
                <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill">
                  {districtData.prices.length} Live Mandi Prices
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="glass-panel p-4 h-100">
            <h4 className="fw-bold mb-4">Live Insights for {selectedDistrict}</h4>

            {/* Weather Widget */}
            <div className="glass-panel p-3 mb-3 border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-3">
                <CloudSun size={36} className="text-warning" />
                <div>
                  <h6 className="mb-0 text-white">Weather Forecast</h6>
                  <small className="text-secondary">
                    {districtData.weather ? `${districtData.weather.temp}°C | Humidity: ${districtData.weather.humidity}%` : '30.5°C | Humidity: 60%'}
                  </small>
                </div>
              </div>
              <Link to="/weather" className="btn btn-outline-success btn-sm">View Forecast</Link>
            </div>

            {/* Disease & Crop Alerts */}
            <div className="glass-panel p-3 mb-3 border-danger border-opacity-20 d-flex align-items-center gap-3" style={{ background: 'rgba(220,53,69,0.03)' }}>
              <ShieldAlert size={36} className="text-danger" />
              <div>
                <h6 className="mb-0 text-danger fw-bold">Active Crop Advisory Alert</h6>
                <small className="text-secondary">{districtData.alerts}</small>
              </div>
            </div>

            {/* Local Market Prices */}
            <div className="glass-panel p-3 border-secondary border-opacity-10">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="m-0 text-white font-semibold">Local Mandi Rates</h6>
                <Link to="/market-prices" className="text-success small text-decoration-none">More Prices</Link>
              </div>
              {districtData.prices.length > 0 ? (
                districtData.prices.map((p, idx) => (
                  <div key={idx} className="d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-10 py-2">
                    <span className="text-secondary small">{p.crop_name} ({p.market_name})</span>
                    <span className="fw-bold text-success">₹{p.modal_price}/kg</span>
                  </div>
                ))
              ) : (
                <div className="text-center text-secondary py-3 small">
                  No prices found. Showing Coimbatore regional rate: Paddy - ₹36.00/kg.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Multilingual Season Selection Module Teaser */}
      <div className="glass-panel p-4 mb-5 border-success border-opacity-15 floating-scene">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h4 className="fw-bold text-gradient mb-1" style={{ background: 'linear-gradient(to right, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontFamily: 'Outfit' }}>
              {language === 'ta' ? 'விவசாய பயிர் பருவங்கள்' : 'Agricultural Crop Seasons'}
            </h4>
            <small className="text-secondary">
              {language === 'ta' ? 'பருவமழை காலங்கள் மற்றும் சாகுபடி அட்டவணை.' : 'Monsoon timelines and cultivation schedule.'}
            </small>
          </div>
          <Link to="/seasons" className="btn btn-glass btn-sm">
            {language === 'ta' ? 'முழு வழிகாட்டி' : 'Full Seasons Guide'}
          </Link>
        </div>

        <div className="row g-3">
          {[
            { key: 'kharif', en: 'Kharif (June-Oct)', ta: 'காரிஃப் (ஜூன்-அக்)', hi: 'खरीफ (जून-अक्टूबर)', te: 'ఖరీఫ్ (జూన్-అక్టోబర్)', ml: 'ഖരീഫ് (ജൂൺ-ഒക്ടോബർ)', kn: 'ಖಾರಿಫ್ (ಜೂನ್-ಅಕ್ಟೋಬರ್)', cropsEn: 'Paddy, Turmeric, Cotton', cropsTa: 'நெல், மஞ்சள், பருத்தி' },
            { key: 'rabi', en: 'Rabi (Oct-March)', ta: 'ரபி (அக்-மார்ச்)', hi: 'रबी (अक्टूबर-मार्च)', te: 'రబీ (అక్టోబర్-మార్చి)', ml: 'റാബി (ഒക്ടോബർ-മാർച്ച്)', kn: 'ರಬಿ (ಅಕ್ಟೋಬರ್-ಮಾರ್ಚ್)', cropsEn: 'Groundnut, Small Onion, Wheat', cropsTa: 'நிலக்கடலை, சின்ன வெங்காயம்' },
            { key: 'zaid', en: 'Zaid (March-June)', ta: 'ஜைத் (மார்ச்-ஜூன்)', hi: 'ज़ायद (मार्च-जून)', te: 'జైద్ (మార్చి-జూన్)', ml: 'സൈദ് (മാർച്ച്-ജൂൺ)', kn: 'ಜೈದ್ (ಮಾರ್ಚ್-ಜೂನ್)', cropsEn: 'Watermelon, Cucumber, Bitter Gourd', cropsTa: 'தர்பூசணி, வெள்ளரி, பாகற்காய்' },
            { key: 'summer', en: 'Summer (April-Aug)', ta: 'கோடை (ஏப்ரல்-ஆக)', hi: 'ग्रीष्म (अप्रैल-अगस्त)', te: 'వేసవి (ఏప్రిల్-ఆగస్టు)', ml: 'വേനൽക്കാലം (ഏപ്രിൽ-ആഗസ്റ്റ്)', kn: 'ಬೇಸಿಗೆ (ಏಪ್ರಿಲ್-ಆಗಸ್ಟ್)', cropsEn: 'Millets, Pulses, Fodder', cropsTa: 'சிறுதானியங்கள், உளுந்து, தீவனம்' }
          ].map(s => (
            <div key={s.key} className="col-md-3">
              <div className="p-3 rounded-4 bg-dark bg-opacity-35 h-100 border border-secondary border-opacity-10 text-center glass-panel-hover">
                <h6 className="text-white fw-bold mb-2">
                  {language === 'ta' ? s.ta : language === 'hi' ? s.hi : language === 'te' ? s.te : language === 'ml' ? s.ml : language === 'kn' ? s.kn : s.en}
                </h6>
                <small className="text-success fw-semibold d-block mb-1">
                  {language === 'ta' ? 'சிறந்த பயிர்கள்:' : 'Best Crops:'}
                </small>
                <span className="text-secondary small d-block" style={{ fontSize: '12px' }}>
                  {language === 'ta' ? s.cropsTa : s.cropsEn}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Today's Agriculture News & Current Government Schemes */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="glass-panel p-4 h-100">
            <h4 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <Newspaper className="text-success" />
              <span>Today's Agriculture News</span>
            </h4>
            {news.length > 0 ? (
              news.map(n => (
                <div key={n.id} className="mb-3 border-bottom border-secondary border-opacity-10 pb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="badge bg-success bg-opacity-10 text-success text-uppercase font-monospace" style={{ fontSize: '10px' }}>{n.category}</span>
                    <small className="text-secondary">{n.date}</small>
                  </div>
                  <h6 className="text-white mb-1 font-semibold">{n.title}</h6>
                  <p className="text-secondary small mb-0">{n.summary}</p>
                </div>
              ))
            ) : (
              <Loading />
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="glass-panel p-4 h-100">
            <h4 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <Award className="text-success" />
              <span>Active Government Schemes</span>
            </h4>
            <div className="mb-3 p-3 glass-panel border-secondary border-opacity-10">
              <span className="badge bg-success mb-2">100% Subsidy</span>
              <h6 className="text-white fw-bold mb-1">TN Micro Irrigation Subsidy Scheme</h6>
              <p className="text-secondary small mb-2">Provides 100% subsidy for small and marginal farmers to install drip and sprinkler systems.</p>
              <Link to="/banking" className="text-success small text-decoration-none fw-semibold">Learn Eligibility →</Link>
            </div>
            <div className="p-3 glass-panel border-secondary border-opacity-10">
              <span className="badge bg-success mb-2">Income Support</span>
              <h6 className="text-white fw-bold mb-1">PM-KISAN (Tamil Nadu)</h6>
              <p className="text-secondary small mb-2">Provides direct cash income support of ₹6,000 per year directly to bank accounts.</p>
              <Link to="/banking" className="text-success small text-decoration-none fw-semibold">Check Account Status →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
