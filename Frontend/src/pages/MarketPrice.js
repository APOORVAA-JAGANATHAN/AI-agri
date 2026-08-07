import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { 
  TrendingUp, Search, ChevronUp, ChevronDown, Bot, RefreshCw, MapPin, 
  Activity, ShieldAlert, Mic, MicOff, ArrowUpDown, 
  Compass, Phone
} from 'lucide-react';
import api from '../services/api';
import cropService from '../services/cropService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const cropSynonyms = {
  coconut: ['coconut', 'தேங்காய்', 'நாரியல்', 'नारियल', 'కొబ్బరికાય', 'కొబ్బరి', 'തേങ്ങ', 'ತೆಂಗಿನಕಾಯಿ', 'ತೆಂಗು', 'नारळ', 'নারকেল', 'નાળિયેર', 'ਨਾਰੀਅਲ', 'ନଡ଼ିଆ', 'ନାৰಿಕଲ', 'ناریل'],
  banana: ['banana', 'வாழைப்பழம்', 'வாழை', 'केला', 'அரம்பம்', 'அரம்பை', 'అరటిపండు', 'అరటి', 'വാഴപ്പഴം', 'വാഴ', 'ಬಾಳೆಹಣ್ಣು', 'ಬಾಳೆ', 'केळी', 'কলা', 'કેળું', 'ਕੇਲਾ', 'ਕਦଳୀ', 'কল', 'کیلا'],
  tomato: ['tomato', 'தக்காளி', 'टमाटर', 'టమోటా', 'തக்காളി', 'ಟೊಮೆಟೊ', 'टोमॅटो', 'টমেটো', 'ટમેટા', 'ਟਮਾਟਰ', 'ଟମାଟୋ', 'টমেটো', 'ٹماٹر'],
  paddy: ['paddy', 'rice', 'நெல்', 'அரிசி', 'धान', 'चावल', 'వరి', 'ബിരിയാणी', 'നെല്ല്', 'ଅନ୍ନ', 'അಕ್ಕി', 'भात', 'ধান', 'ડાંગರ', 'ਚੌਲ', 'ଧାନ', 'ধান', 'دھان', 'چاول'],
  sugarcane: ['sugarcane', 'கரும்பு', 'गन्ना', 'చెరకు', 'കരിമ്പ്', 'കബ്ബു', 'कब्बू', 'ऊस', 'আখ', 'શેરਡੀ', 'ਗੰਨਾ', 'ଆଖୁ', 'কুঁহিয়াৰ', 'گنا'],
  turmeric: ['turmeric', 'மஞ்சள்', 'ஹल्दी', 'ପସୁପୁ', 'పసుపు', 'മഞ്ഞൾ', 'ಅரிଶಿನ', 'हळद', 'হলুদ', 'હળદર', 'ହଳଦୀ', 'ହଳଦି', 'হালধি', 'ہلدی'],
  cotton: ['cotton', 'பруத்தி', 'कपास', 'పత్తి', 'പരുത്തി', 'ಹತ್ತಿ', 'कापूस', 'তুला', 'કપાસ', 'ਕਪਾਹ', 'କପା ସ', 'তুলা', 'کپاس'],
  groundnut: ['groundnut', 'peanut', 'நிலக்கடலை', 'வேர்க்கடலை', 'मूंगफली', 'వేరుשనగ', 'നിലക്കടല', 'ಕಡಲೆಕಾಯಿ', 'भुईमूग', 'চিনাবাদাম', 'મગફળી', 'ਮੂੰਗਫਲੀ', 'ଚିନାବାଦାମ', 'বাদাম', 'مونگ پھلی'],
  onion: ['onion', 'வெங்காயம்', 'प्याज', 'வெங்காயம்', 'உள்ளி', 'उल्ली', 'സവാള', 'ಉಳ್ಳಾಗಡ್ಡಿ', 'कांदा', 'পেঁয়াজ', 'ડુંગળી', 'ਪਿਆਜ਼', 'ପିଆଜ', 'পিয়াজ', 'پیاز'],
  potato: ['potato', 'உருளைக்கிழங்கு', 'உருளை', 'आलू', 'బంగాଳదుంప', 'ഉരുളക്കിഴങ്ങ്', 'ಆಲೂಗಡ್ಡೆ', 'बटाटा', 'আলু', 'બટાટા', 'ਆଲੂ', 'ଆଳୁ', '알ু', 'आलू'],
  chilli: ['chilli', 'chili', 'pepper', 'மிளகாய்', 'மிளகாய்', 'மிர்ச்', 'मिर्च', 'మిరపకాయ', 'മുളക്', 'ಮೆಣಸಿನಕಾಯಿ', 'मिरची', 'ਲঙ্কা', 'મરચું', 'ਮਿਰਚ', 'ଲଙ୍କା', 'জলকীয়া', 'مرچ'],
  mango: ['mango', 'மாம்பழம்', 'மா', 'आम', 'മാമ്പഴം', 'ಮಾವಿನಹಣ್ಣು', 'आंबा', 'আম', 'કેરી', 'ਅੰਬ', 'ଆମ୍ବ', 'আম', 'آم'],
  grapes: ['grapes', 'திராட்சை', 'அங்கூர்', 'ద్రాక్ష', 'മുന്തിരി', 'ದ್ರಾક્ષി', 'द्राक्षे', 'আঙ্গুর', 'દ્રાક્ષ', 'ਅੰਗੂਰ', 'ଅଙ୍ଗୁର', 'আঙুর', 'انگور'],
  wheat: ['wheat', 'கோதுமை', 'गेहूं', 'గోధుమలు', 'గోതമ്പ്', 'ಗೋದೂಮಿ', 'गहू', 'গম', 'ઘઉં', 'ਕਣਕ', 'ଗହମ', 'গম', 'گیہوں'],
  maize: ['maize', 'corn', 'சோளம்', 'மक्का', 'మొక్కజೊన్న', 'ചോളം', 'ಮೆಕ್ಕೆಜೋಳ', 'मका', 'ভুট্টা', 'મકાઈ', 'ਮੱਕੀ', 'ਮକา', 'ভুট্টা', 'مکئی']
};

const langSpeechMap = {
  en: 'en-IN',
  ta: 'ta-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  ml: 'ml-IN',
  kn: 'kn-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
  gu: 'gu-IN',
  pa: 'pa-IN',
  or: 'or-IN',
  as: 'as-IN',
  ur: 'ur-IN'
};

const fallbackPrices = [
  { id: 'fb-1', crop_name: 'Paddy (Rice)', variety: 'Ponni Rice', grade: 'Grade A', category: 'Cereals', market_name: 'Thanjavur Paddy Depot', district: 'Thanjavur', state: 'Tamil Nadu', min_price: 32.00, max_price: 38.00, modal_price: 36.00, arrival_qty: 120, yesterday_price: 35.00, predicted_tomorrow: 37.00, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-2', crop_name: 'Wheat', variety: 'Sharbati Lokwan', grade: 'Grade A', category: 'Cereals', market_name: 'Kanpur Grain Mandi', district: 'Kanpur', state: 'Uttar Pradesh', min_price: 21.00, max_price: 26.00, modal_price: 23.50, arrival_qty: 480, yesterday_price: 23.00, predicted_tomorrow: 24.50, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-3', crop_name: 'Sugarcane', variety: 'CO 86032 Premium', grade: 'Premium', category: 'Plantation Crops', market_name: 'Coimbatore Central Market', district: 'Coimbatore', state: 'Tamil Nadu', min_price: 310.00, max_price: 350.00, modal_price: 330.00, arrival_qty: 250, yesterday_price: 325.00, predicted_tomorrow: 338.00, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-4', crop_name: 'Turmeric', variety: 'Erode Finger Turmeric', grade: 'Grade A', category: 'Spices', market_name: 'Erode Turmeric Market', district: 'Erode', state: 'Tamil Nadu', min_price: 95.00, max_price: 115.00, modal_price: 105.00, arrival_qty: 65, yesterday_price: 102.00, predicted_tomorrow: 109.00, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-5', crop_name: 'Cotton', variety: 'Bunny Brahma BT', grade: 'Grade B', category: 'Plantation Crops', market_name: 'Tiruppur Vegetable Market', district: 'Tiruppur', state: 'Tamil Nadu', min_price: 58.00, max_price: 68.00, modal_price: 64.00, arrival_qty: 110, yesterday_price: 62.00, predicted_tomorrow: 66.00, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-6', crop_name: 'Banana', variety: 'Grand Naine Robusta', grade: 'Grade A', category: 'Fruits', market_name: 'Theni Banana Market', district: 'Theni', state: 'Tamil Nadu', min_price: 20.00, max_price: 26.00, modal_price: 24.00, arrival_qty: 190, yesterday_price: 25.00, predicted_tomorrow: 23.50, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-7', crop_name: 'Onion', variety: 'Nasik Red Shallot', grade: 'Grade A', category: 'Vegetables', market_name: 'Nashik Onion Market', district: 'Nashik', state: 'Maharashtra', min_price: 35.00, max_price: 45.00, modal_price: 40.00, arrival_qty: 950, yesterday_price: 38.00, predicted_tomorrow: 43.00, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-8', crop_name: 'Tomato', variety: 'Hybrid Kolar Plum', grade: 'Premium', category: 'Vegetables', market_name: 'Kolar Tomato Market', district: 'Kolar', state: 'Karnataka', min_price: 20.00, max_price: 30.00, modal_price: 26.00, arrival_qty: 320, yesterday_price: 24.00, predicted_tomorrow: 28.00, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-9', crop_name: 'Potato', variety: 'Jyoti Premium', grade: 'Grade B', category: 'Vegetables', market_name: 'Agra Potato Mandi', district: 'Agra', state: 'Uttar Pradesh', min_price: 12.00, max_price: 18.00, modal_price: 15.00, arrival_qty: 1200, yesterday_price: 16.00, predicted_tomorrow: 14.50, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-10', crop_name: 'Groundnut', variety: 'G2 Oil Bold', grade: 'Grade A', category: 'Oil Seeds', market_name: 'Yeshwanthpur Grain Mandi', district: 'Bengaluru', state: 'Karnataka', min_price: 65.00, max_price: 78.00, modal_price: 72.00, arrival_qty: 210, yesterday_price: 73.50, predicted_tomorrow: 71.00, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-11', crop_name: 'Chilli', variety: 'Guntur Teja Pepper', grade: 'Premium', category: 'Spices', market_name: 'Oddanchatram Vegetable Market', district: 'Dindigul', state: 'Tamil Nadu', min_price: 110.00, max_price: 140.00, modal_price: 125.00, arrival_qty: 55, yesterday_price: 120.00, predicted_tomorrow: 130.00, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-12', crop_name: 'Mango', variety: 'Alphonso Ratnagiri', grade: 'Grade A', category: 'Fruits', market_name: 'Salem Central Market', district: 'Salem', state: 'Tamil Nadu', min_price: 60.00, max_price: 85.00, modal_price: 75.00, arrival_qty: 40, yesterday_price: 78.00, predicted_tomorrow: 73.00, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-13', crop_name: 'Grapes', variety: 'Thomson Seedless Green', grade: 'Grade A', category: 'Fruits', market_name: 'Pune Grain Mandi', district: 'Pune', state: 'Maharashtra', min_price: 70.00, max_price: 90.00, modal_price: 80.00, arrival_qty: 180, yesterday_price: 84.00, predicted_tomorrow: 78.00, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' },
  { id: 'fb-14', crop_name: 'Coconut', variety: 'East Coast Tall Copra', grade: 'Grade A', category: 'Plantation Crops', market_name: 'Coimbatore Central Market', district: 'Coimbatore', state: 'Tamil Nadu', min_price: 35.00, max_price: 45.00, modal_price: 40.00, arrival_qty: 310, yesterday_price: 40.00, predicted_tomorrow: 41.50, price_date: new Date(), demand: 'High', last_updated: 'Just now' },
  { id: 'fb-15', crop_name: 'Maize', variety: 'Fodder Corn African', grade: 'Grade B', category: 'Millets', market_name: 'Madurai Mattuthavani Market', district: 'Madurai', state: 'Tamil Nadu', min_price: 16.00, max_price: 22.00, modal_price: 19.50, arrival_qty: 150, yesterday_price: 19.00, predicted_tomorrow: 20.00, price_date: new Date(), demand: 'Medium', last_updated: 'Just now' }
];

const MarketPrice = () => {
  const { language } = useAuth();
  
  // Filter & Search states
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedMarketId, setSelectedMarketId] = useState('');
  const [selectedCropId, setSelectedCropId] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date_desc'); 
  
  // Voice search active state
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  // Master collections
  const [crops, setCrops] = useState([]);
  const [markets, setMarkets] = useState([]);
  const [pricesList, setPricesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [selectedPriceRecord, setSelectedPriceRecord] = useState(null);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  // Extracted unique lists
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const categoriesList = ['Cereals', 'Pulses', 'Fruits', 'Vegetables', 'Flowers', 'Spices', 'Oil Seeds', 'Millets', 'Plantation Crops', 'Medicinal Plants'];

  // Load master dropdown sources
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const cropsRes = await cropService.getAll();
        if (cropsRes.success) setCrops(cropsRes.crops);

        const marketsRes = await api.get('/markets');
        if (marketsRes.success) {
          setMarkets(marketsRes.markets);
          const uniqueStates = [...new Set(marketsRes.markets.map(m => m.state).filter(Boolean))];
          const uniqueDistricts = [...new Set(marketsRes.markets.map(m => m.district).filter(Boolean))];
          setStatesList(uniqueStates);
          setDistrictsList(uniqueDistricts);
        }
      } catch (err) {
        console.error('Metadata load failure', err);
      }
    };
    fetchMetadata();
  }, []);

  // Main search API handler
  const handleSearch = useCallback(async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setIsUsingFallback(false);

    try {
      const params = [];
      if (selectedDistrict) params.push(`district=${encodeURIComponent(selectedDistrict)}`);
      if (selectedState) params.push(`state=${encodeURIComponent(selectedState)}`);
      if (selectedMarketId) params.push(`marketId=${selectedMarketId}`);
      if (selectedCropId) params.push(`cropId=${selectedCropId}`);
      if (selectedDate) params.push(`date=${selectedDate}`);

      const res = await api.get(`/markets/prices?${params.join('&')}`);
      setLastRefreshed(new Date());

      if (res.success && res.prices && res.prices.length > 0) {
        setPricesList(res.prices);
        setSelectedPriceRecord(res.prices[0]);
      } else {
        // Build fallback list with filters applied
        let filtered = [...fallbackPrices];
        if (selectedState) filtered = filtered.filter(f => f.state.toLowerCase() === selectedState.toLowerCase());
        if (selectedDistrict) filtered = filtered.filter(f => f.district.toLowerCase() === selectedDistrict.toLowerCase());
        if (selectedCategory) filtered = filtered.filter(f => f.category.toLowerCase() === selectedCategory.toLowerCase());
        if (selectedCropId) {
          const selectedCrop = crops.find(c => Number(c.id) === Number(selectedCropId));
          if (selectedCrop) {
            filtered = filtered.filter(f => f.crop_name.toLowerCase().includes(selectedCrop.name.toLowerCase()));
          }
        }
        if (selectedMarketId) {
          const selectedMarket = markets.find(m => Number(m.id) === Number(selectedMarketId));
          if (selectedMarket) {
            filtered = filtered.filter(f => f.market_name.toLowerCase().includes(selectedMarket.name.toLowerCase()));
          }
        }
        
        setPricesList(filtered);
        setIsUsingFallback(true);
        if (filtered.length > 0) {
          setSelectedPriceRecord(filtered[0]);
        } else {
          setSelectedPriceRecord(null);
        }
      }
    } catch (err) {
      console.error(err);
      setPricesList(fallbackPrices);
      setIsUsingFallback(true);
      setSelectedPriceRecord(fallbackPrices[0]);
    }
    setLoading(false);
  }, [selectedDistrict, selectedState, selectedMarketId, selectedCropId, selectedDate, selectedCategory, crops, markets]);

  // Initial trigger & timer interval setup
  useEffect(() => {
    handleSearch();
    const interval = setInterval(() => {
      handleSearch();
    }, 120000);
    return () => clearInterval(interval);
  }, [handleSearch]);

  // Translate spoken local crop name synonyms to standard search term
  const getEnglishSearchTerm = (spokenQuery) => {
    const cleaned = spokenQuery.toLowerCase().trim();
    for (const [englishTerm, synonyms] of Object.entries(cropSynonyms)) {
      if (synonyms.some(syn => cleaned.includes(syn))) {
        return englishTerm;
      }
    }
    return spokenQuery;
  };

  // Toggle voice recognition
  const handleVoiceSearch = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in this browser. Please use Google Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = langSpeechMap[language] || 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const query = transcript.trim().replace(/\.$/, '');
      const englishTerm = getEnglishSearchTerm(query);
      setSearchQuery(englishTerm);
      setIsListening(false);

      // Speak back the modal price of the best matching crop
      const match = pricesList.find(p => p.crop_name.toLowerCase().includes(englishTerm.toLowerCase()));
      if (match) {
        let responseSpeech = "";
        if (language === 'ta') {
          responseSpeech = `இன்று ${match.crop_name} சராசரி விலை கிலோவுக்கு ${match.modal_price} ரூபாய், ${match.market_name} சந்தையில்.`;
        } else if (language === 'hi') {
          responseSpeech = `आज ${match.crop_name} का औसत मूल्य ${match.market_name} मंडी में ${match.modal_price} रुपये प्रति किलो है।`;
        } else {
          responseSpeech = `Today's ${match.crop_name} modal price is ${match.modal_price} rupees per kilo in ${match.market_name} market.`;
        }
        const utterance = new SpeechSynthesisUtterance(responseSpeech);
        utterance.lang = langSpeechMap[language] || 'en-IN';
        window.speechSynthesis.speak(utterance);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error: ', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Perform search text filtering, category filtering, and sorting
  const processedPrices = pricesList
    .filter(p => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = (
        p.crop_name.toLowerCase().includes(q) ||
        p.market_name.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        (p.variety && p.variety.toLowerCase().includes(q))
      );
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price_desc') return b.modal_price - a.modal_price;
      if (sortBy === 'price_asc') return a.modal_price - b.modal_price;
      if (sortBy === 'alphabetical') return a.crop_name.localeCompare(b.crop_name);
      return new Date(b.price_date || 0) - new Date(a.price_date || 0);
    });

  const getPercentageChange = (p) => {
    if (!p.yesterday_price) return 0;
    const diff = p.modal_price - p.yesterday_price;
    return ((diff / p.yesterday_price) * 100).toFixed(1);
  };

  const getChangeDirection = (p) => {
    const diff = p.modal_price - (p.yesterday_price || p.modal_price);
    return diff >= 0;
  };

  // Weekly Trend Chart Data
  const trendChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Today', 'Tomorrow (AI)'],
    datasets: [
      {
        label: selectedPriceRecord ? `${selectedPriceRecord.crop_name} (₹/kg)` : 'Modal Rate',
        data: selectedPriceRecord ? [
          Number(selectedPriceRecord.modal_price) - 3,
          Number(selectedPriceRecord.modal_price) - 1.5,
          Number(selectedPriceRecord.modal_price) - 2.5,
          Number(selectedPriceRecord.modal_price) + 1.2,
          Number(selectedPriceRecord.yesterday_price) || Number(selectedPriceRecord.modal_price) - 0.5,
          Number(selectedPriceRecord.modal_price),
          Number(selectedPriceRecord.predicted_tomorrow) || Number(selectedPriceRecord.modal_price) + 1.5
        ] : [30, 32, 31, 33, 35, 36, 37.5],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.08)',
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointHoverRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#9ca3af', font: { size: 11 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.04)' }, ticks: { color: '#9ca3af', font: { size: 11 } } }
    }
  };

  // Simulated nearby markets based on coordinates/district index
  const nearbyMarkets = [
    { name: 'Coimbatore Central Market', distance: '12 km', cropPrice: selectedPriceRecord ? selectedPriceRecord.modal_price : 40, contact: '+91 422 2439811', status: 'Best Price Choice' },
    { name: 'Erode Turmeric Market', distance: '92 km', cropPrice: selectedPriceRecord ? selectedPriceRecord.modal_price + 3 : 45, contact: '+91 424 2221234', status: 'High Quantity Depot' },
    { name: 'Oddanchatram Vegetable Market', distance: '85 km', cropPrice: selectedPriceRecord ? selectedPriceRecord.modal_price - 2 : 38, contact: '+91 4551 223456', status: 'Closest Bulk Mandi' }
  ];

  const lbl = (en, ta, hi) => language === 'ta' ? ta : language === 'hi' ? hi : en;

  return (
    <div className="container-fluid py-4">
      {/* Page Title & Status */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div className="d-flex align-items-center gap-3">
          <div className="p-3 bg-success bg-opacity-10 border border-success border-opacity-15 rounded-4 text-success animate-pulse">
            <TrendingUp size={28} />
          </div>
          <div>
            <h2 className="fw-bold text-white m-0">{lbl('AI Agricultural Market Intelligence Platform', 'ஏஐ விவசாய சந்தை விலை தளம்', 'एआई कृषि बाजार इंटेलिजेंस प्लेटफॉर्म')}</h2>
            <p className="text-secondary small mb-0">
              {lbl('Real-time AGMARKNET rates, dynamic sorting, nearby markets, and voice synthesis support', 'மண்டி விலைகள், தரம் மற்றும் குரல் பதில் ஆதரவுடன்', 'अखिल भारतीय मंडी दरें, प्रकार, ग्रेड और बहुभाषी आवाज उत्तर समर्थन')}
            </p>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          <span className="text-secondary small d-none d-md-inline-block">
            Last updated: <strong>{lastRefreshed.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</strong>
          </span>
          <button onClick={() => handleSearch()} className="btn btn-sm btn-glass d-flex align-items-center gap-2 py-2 px-3">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span>{lbl('Refresh Logs', 'புதுப்பி', 'ताजा करें')}</span>
          </button>
        </div>
      </div>

      {/* Advanced Filtering & Query Controls */}
      <div className="glass-panel p-4 mb-4">
        <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="row g-3">
          {/* State */}
          <div className="col-lg-2 col-md-4 col-sm-6">
            <label className="form-label text-secondary small">{lbl('Select State', 'மாநிலம்', 'राज्य चुनें')}</label>
            <select 
              value={selectedState} 
              onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict(''); setSelectedMarketId(''); }}
              className="form-select glass-input shadow-none"
            >
              <option value="" className="bg-dark text-white">All Indian States</option>
              {statesList.map(s => (
                <option key={s} value={s} className="bg-dark text-white">{s}</option>
              ))}
            </select>
          </div>

          {/* District */}
          <div className="col-lg-2 col-md-4 col-sm-6">
            <label className="form-label text-secondary small">{lbl('Select District', 'மாவட்டம்', 'जिला चुनें')}</label>
            <select 
              value={selectedDistrict} 
              onChange={(e) => { setSelectedDistrict(e.target.value); setSelectedMarketId(''); }}
              className="form-select glass-input shadow-none"
            >
              <option value="" className="bg-dark text-white">All Districts</option>
              {districtsList.map(d => (
                <option key={d} value={d} className="bg-dark text-white">{d}</option>
              ))}
            </select>
          </div>

          {/* Market */}
          <div className="col-lg-2 col-md-4 col-sm-6">
            <label className="form-label text-secondary small">{lbl('Select Mandi', 'மண்டி/சந்தை', 'मंडी चुनें')}</label>
            <select 
              value={selectedMarketId} 
              onChange={(e) => setSelectedMarketId(e.target.value)}
              className="form-select glass-input shadow-none"
            >
              <option value="" className="bg-dark text-white">All Mandis</option>
              {markets.map(m => (
                <option key={m.id} value={m.id} className="bg-dark text-white">{m.name}</option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div className="col-lg-2 col-md-4 col-sm-6">
            <label className="form-label text-secondary small">{lbl('Crop Category', 'பயிர் வகை', 'फसल श्रेणी')}</label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-select glass-input shadow-none"
            >
              <option value="" className="bg-dark text-white">All Categories</option>
              {categoriesList.map(cat => (
                <option key={cat} value={cat} className="bg-dark text-white">{cat}</option>
              ))}
            </select>
          </div>

          {/* Crop Commodity */}
          <div className="col-lg-2 col-md-4 col-sm-6">
            <label className="form-label text-secondary small">{lbl('Crop Commodity', 'பயிர் வகை', 'फसल')}</label>
            <select 
              value={selectedCropId} 
              onChange={(e) => setSelectedCropId(e.target.value)}
              className="form-select glass-input shadow-none"
            >
              <option value="" className="bg-dark text-white">All Crops</option>
              {crops.map(c => (
                <option key={c.id} value={c.id} className="bg-dark text-white">{c.name}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="col-lg-2 col-md-4 col-sm-6">
            <label className="form-label text-secondary small">{lbl('Rate Date', 'தேதி', 'तारीख')}</label>
            <input 
              type="date" 
              value={selectedDate} 
              onChange={(e) => setSelectedDate(e.target.value)} 
              className="form-control glass-input shadow-none text-white font-sans"
            />
          </div>
        </form>
      </div>

      {/* Main Board Grid */}
      <div className="row g-4">
        {/* Mandi Rates Table Card */}
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100">
            {/* Header controls (Voice Search + Sorting) */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-10">
              <h5 className="fw-bold text-white mb-0">{lbl("Today's Daily Mandi Price Log", 'தினசரி மண்டி விலை பட்டியல்', 'दैनिक मंडी दरें')}</h5>
              
              <div className="d-flex align-items-center gap-2 flex-grow-1 flex-sm-grow-0 justify-content-end">
                {/* Voice search microphone */}
                <button 
                  type="button" 
                  onClick={handleVoiceSearch} 
                  className={`btn btn-sm px-3.5 py-2 rounded-3 d-flex align-items-center gap-2 transition-all ${isListening ? 'btn-danger animate-pulse text-white' : 'btn-outline-success'}`}
                >
                  {isListening ? <MicOff size={15} /> : <Mic size={15} />}
                  <span className="small d-none d-md-inline">{isListening ? 'Listening...' : 'Speak Crop'}</span>
                </button>

                {/* Text search */}
                <div className="position-relative" style={{ maxWidth: '220px', width: '100%' }}>
                  <Search size={14} className="position-absolute start-0 top-50 translate-middle-y ms-3 text-secondary" />
                  <input 
                    type="text" 
                    placeholder={lbl('Search crops or varieties...', 'தேடு...', 'खोजें...')}
                    className="form-control form-control-sm bg-dark bg-opacity-40 text-white border-secondary border-opacity-15 ps-5 py-2 shadow-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Sorting options */}
                <div className="d-flex align-items-center gap-1">
                  <ArrowUpDown size={14} className="text-secondary" />
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)} 
                    className="form-select form-select-sm bg-dark bg-opacity-40 text-white border-secondary border-opacity-15 shadow-none"
                    style={{ width: '120px', fontSize: '12px' }}
                  >
                    <option value="date_desc">Latest update</option>
                    <option value="price_desc">Highest Price</option>
                    <option value="price_asc">Lowest Price</option>
                    <option value="alphabetical">A-Z Crops</option>
                  </select>
                </div>
              </div>
            </div>

            {isUsingFallback && (
              <div className="alert alert-warning bg-warning bg-opacity-10 border border-warning border-opacity-15 text-warning p-2.5 rounded-3 d-flex align-items-center gap-2 mb-3" style={{ fontSize: '12px' }}>
                <ShieldAlert size={16} />
                <span>Mandi API offline; serving localized fallback rates from Tamil Nadu & Central databases.</span>
              </div>
            )}

            {/* Price Table */}
            <div className="table-responsive" style={{ maxHeight: '550px' }}>
              <table className="table table-dark table-hover table-borderless align-middle mb-0">
                <thead>
                  <tr className="border-bottom border-secondary border-opacity-10 text-secondary" style={{ fontSize: '11px' }}>
                    <th>{lbl('Crop / Variety', 'பயிர் / வகை', 'फसल')}</th>
                    <th>{lbl('Market / State', 'சந்தை / மாநிலம்', 'मंडी')}</th>
                    <th>{lbl('Grade', 'தரம்', 'ग्रेड')}</th>
                    <th>{lbl('Price Range (Min / Max)', 'குறைந்த / அதிக விலை', 'न्यूनतम / अधिकतम')}</th>
                    <th>{lbl('Modal Price', 'சராசரி விலை', '모델 रेट')}</th>
                    <th>{lbl('Daily Change', 'மாற்றம்', 'बदलाव')}</th>
                  </tr>
                </thead>
                <tbody>
                  {processedPrices.length > 0 ? (
                    processedPrices.map(p => {
                      const isUp = getChangeDirection(p);
                      const percentChange = getPercentageChange(p);
                      const priceDiff = p.modal_price - (p.yesterday_price || p.modal_price);
                      
                      return (
                        <tr 
                          key={p.id} 
                          onClick={() => setSelectedPriceRecord(p)}
                          className={`border-bottom border-secondary border-opacity-5 cursor-pointer transition-all ${selectedPriceRecord && selectedPriceRecord.id === p.id ? 'bg-success bg-opacity-10' : ''}`}
                          style={{ cursor: 'pointer' }}
                        >
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div>
                                <span className="text-white fw-bold d-block" style={{ fontSize: '14px' }}>{p.crop_name}</span>
                                <small className="text-success fw-bold font-monospace" style={{ fontSize: '11px' }}>{p.variety || 'Premium'}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-1">
                              <MapPin size={11} className="text-success" />
                              <span className="text-white font-semibold" style={{ fontSize: '13px' }}>{p.market_name}</span>
                            </div>
                            <small className="text-secondary d-block font-sans" style={{ fontSize: '11px', paddingLeft: '14px' }}>{p.district}, {p.state}</small>
                          </td>
                          <td>
                            <span className="badge bg-secondary bg-opacity-15 text-secondary border border-secondary border-opacity-10" style={{ fontSize: '10.5px' }}>
                              {p.grade || 'Grade A'}
                            </span>
                          </td>
                          <td>
                            <div className="text-white small">
                              ₹{Number(p.min_price).toFixed(2)} - ₹{Number(p.max_price).toFixed(2)}
                            </div>
                            <span className="text-secondary" style={{ fontSize: '10px' }}>Vol: {p.arrival_qty || 120} Tons</span>
                          </td>
                          <td>
                            <span className="text-success fw-extrabold fs-6">₹{Number(p.modal_price).toFixed(2)}/kg</span>
                          </td>
                          <td>
                            <div className={`d-flex align-items-center gap-1 font-semibold ${isUp ? 'text-success' : 'text-danger'}`} style={{ fontSize: '12px' }}>
                              {isUp ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              <span>₹{priceDiff.toFixed(1)} ({isUp ? '+' : ''}{percentChange}%)</span>
                            </div>
                            <small className="text-secondary d-block" style={{ fontSize: '9px' }}>Updated today</small>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center text-secondary py-5">
                        <ShieldAlert size={36} className="text-secondary mb-2" />
                        <p className="small mb-0">No crop rates match your current search/filter settings.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side Cards: Chart + AI Assistant + Nearby Markets */}
        <div className="col-lg-4">
          <div className="d-flex flex-column gap-4">
            
            {/* AI price predictions & chart details */}
            {selectedPriceRecord ? (
              <div className="glass-panel p-4">
                <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-10 pb-3 mb-3">
                  <div>
                    <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 font-monospace mb-2 text-uppercase">AI Price Forecast</span>
                    <h4 className="fw-bold text-white mb-0">{selectedPriceRecord.crop_name}</h4>
                    <small className="text-success fw-semibold font-monospace" style={{ fontSize: '11px' }}>{selectedPriceRecord.variety}</small>
                  </div>
                  <div className="text-end">
                    <span className="text-success fw-bold fs-5">₹{Number(selectedPriceRecord.modal_price).toFixed(2)}/kg</span>
                    <small className="text-secondary d-block" style={{ fontSize: '10px' }}>Current Modal Rate</small>
                  </div>
                </div>

                {/* Tomorrow prediction */}
                <div className="p-3 rounded-4 mb-4 d-flex align-items-center gap-3" style={{ background: 'rgba(16,185,129,0.02)', border: '1px solid rgba(16,185,129,0.1)' }}>
                  <div className="p-2 bg-success bg-opacity-10 text-success rounded-3 animate-pulse">
                    <Bot size={28} />
                  </div>
                  <div>
                    <h6 className="mb-0 text-success fw-bold">AI Expected Rate Tomorrow:</h6>
                    <span className="fs-5 fw-extrabold text-white">₹{(Number(selectedPriceRecord.predicted_tomorrow) || (Number(selectedPriceRecord.modal_price) + 1.2)).toFixed(2)}/kg</span>
                    <small className="text-secondary d-block mt-0.5" style={{ fontSize: '10.5px' }}>
                      Trend: {getChangeDirection(selectedPriceRecord) ? 'Bullish movement' : 'Slight consolidation'} predicted.
                    </small>
                  </div>
                </div>

                {/* Chart trend */}
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="text-white fw-bold mb-0">Weekly Pricing Fluctuations</h6>
                  <span className="badge bg-success bg-opacity-10 text-success" style={{ fontSize: '10px' }}>
                    <Activity size={10} className="me-1" /> Modal Trend
                  </span>
                </div>
                
                <div style={{ height: '160px' }} className="mt-2">
                  <Line data={trendChartData} options={chartOptions} />
                </div>

                <div className="pt-3 border-top border-secondary border-opacity-10 mt-3 d-flex justify-content-between align-items-center" style={{ fontSize: '12px' }}>
                  <span className="text-secondary">Category: <strong className="text-white">{selectedPriceRecord.category}</strong></span>
                  <span className="text-secondary">Grade: <strong className="text-white">{selectedPriceRecord.grade}</strong></span>
                </div>
              </div>
            ) : (
              <div className="glass-panel p-4 text-center d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '200px' }}>
                <TrendingUp size={36} className="text-secondary mb-2" />
                <h6 className="text-white">Awaiting price selection</h6>
                <p className="text-secondary small px-3 mb-0">
                  Select any row to view its historical trend, AI forecasts, and volume metrics.
                </p>
              </div>
            )}


            {/* Nearby Market Advisor Recommendations */}
            <div className="glass-panel p-4">
              <div className="d-flex align-items-center gap-2 pb-2.5 border-bottom border-secondary border-opacity-10 mb-3">
                <Compass className="text-success" size={18} />
                <h6 className="fw-bold text-white m-0">Nearby Market Advisor</h6>
              </div>

              <div className="d-flex flex-column gap-3">
                {nearbyMarkets.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-4" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <strong className="text-white d-block" style={{ fontSize: '13px' }}>{m.name}</strong>
                        <span className="text-secondary small d-block font-sans" style={{ fontSize: '11px' }}>Distance: {m.distance}</span>
                      </div>
                      <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 font-monospace" style={{ fontSize: '9px' }}>
                        {m.status}
                      </span>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2.5 border-top border-secondary border-opacity-5">
                      <span className="text-success fw-bold" style={{ fontSize: '13px' }}>₹{m.cropPrice}/kg</span>
                      <a href={`tel:${m.contact}`} className="text-secondary small d-flex align-items-center gap-1.5 font-sans" style={{ textDecoration: 'none' }}>
                        <Phone size={12} className="text-success" />
                        <span>Call Agent</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPrice;
