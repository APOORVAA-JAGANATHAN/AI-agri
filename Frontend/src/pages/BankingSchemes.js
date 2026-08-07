import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Landmark, Award, ShieldCheck, CreditCard, Calculator, 
  ExternalLink, Phone, ChevronDown, ChevronUp, CheckCircle, Percent
} from 'lucide-react';

const BankingSchemes = () => {
  const { language } = useAuth();
  const [activeTab, setActiveTab] = useState('banking'); // 'banking', 'subsidies', 'schemes', 'insurance'
  
  // EMI Calculator state
  const [principal, setPrincipal] = useState('100000');
  const [rate, setRate] = useState('7');
  const [years, setYears] = useState('5');
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  // Loan Eligibility state
  const [landSize, setLandSize] = useState('2.5');
  const [cropType, setCropType] = useState('Paddy');
  const [eligibilityResult, setEligibilityResult] = useState(null);

  const calculateEmi = (e) => {
    if (e) e.preventDefault();
    const p = Number(principal);
    const r = Number(rate) / 12 / 100;
    const n = Number(years) * 12;
    if (r === 0) {
      setEmi(Math.round(p / n));
      setTotalInterest(0);
      return;
    }
    const emiVal = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const rounded = Math.round(emiVal);
    setEmi(rounded);
    setTotalInterest(Math.round(rounded * n - p));
  };

  const checkEligibility = (e) => {
    if (e) e.preventDefault();
    const size = Number(landSize);
    let scaleVal = 50000; // base credit limit per acre
    if (cropType === 'Sugarcane') scaleVal = 80000;
    if (cropType === 'Banana') scaleVal = 100000;
    if (cropType === 'Turmeric') scaleVal = 75000;
    if (cropType === 'Coconut') scaleVal = 90000;

    const maxLimit = Math.round(size * scaleVal);
    setEligibilityResult({
      eligible: true,
      amount: maxLimit,
      recommended: size <= 5 ? 'SBI Kisan Credit Card (KCC) - No Collateral required' : 'NABARD Farm Development Loan'
    });
  };

  const lbl = (en, ta, hi) => language === 'ta' ? ta : language === 'hi' ? hi : en;

  // Static Data
  const loanProducts = [
    {
      id: 1, bank: 'SBI', icon: '🏦', color: '#1e88e5',
      name_en: 'SBI Kisan Credit Card (KCC)', name_ta: 'SBI கிசான் கிரெடிட் கார்டு', name_hi: 'SBI किसान क्रेडिट कार्ड',
      rate: 7, max: 300000, tenure: 5,
      desc_en: 'Revolving credit for crop production, post-harvest, allied activities. No collateral up to ₹1.6 Lakhs.',
      desc_ta: 'பயிர் உற்பத்தி, அறுவடைக்கு பின் மற்றும் துணை நடவடிக்கைகளுக்கு கடன். ₹1.6 லட்சம் வரை பிணையம் தேவையில்லை.',
      desc_hi: 'फसल उत्पादन, कटाई के बाद और संबद्ध गतिविधियों के लिए ऋण। ₹1.6 लाख तक कोई गारंटी नहीं।',
      eligibility_en: 'Farmers, tenant farmers, oral lessees, SHGs', phone: '1800 11 2211', url: 'https://sbi.co.in'
    },
    {
      id: 2, bank: 'Canara', icon: '🌿', color: '#43a047',
      name_en: 'Canara Kisan OD (Overdraft)', name_ta: 'கனரா கிசான் ஓவர் ட்ராஃப்ட்', name_hi: 'कैनरा किसान ओवरड्राफ्ट',
      rate: 7, max: 500000, tenure: 1,
      desc_en: 'Short-term crop loans on OD basis with 3% interest subvention. Ideal for seasonal expenses.',
      desc_ta: 'OD அடிப்படையில் குறுகிய கால பயிர் கடன்; 3% மானிய வட்டி. பருவகால செலவுகளுக்கு சிறந்தது.',
      desc_hi: 'OD आधार पर अल्पकालिक फसल ऋण, 3% ब्याज सहायता। मौसमी खर्चों के लिए आदर्श।',
      eligibility_en: 'All farmers in notified districts', phone: '1800 425 0018', url: 'https://canarabank.com'
    },
    {
      id: 3, bank: 'NABARD', icon: '🌾', color: '#f57c00',
      name_en: 'NABARD Farm Development Loan', name_ta: 'NABARD பண்ணை மேம்பாட்டு கடன்', name_hi: 'NABARD फार्म विकास ऋण',
      rate: 8.5, max: 2000000, tenure: 15,
      desc_en: 'Long-term investment credit for land development, irrigation, allied activities.',
      desc_ta: 'நில மேம்பாடு, பாசனம் மற்றும் துணை நடவடிக்கைகளுக்கு நீண்ட கால முதலீட்டு கடன்.',
      desc_hi: 'भूमि विकास, सिंचाई और सहायक गतिविधियों के लिए दीर्घकालिक निवेश ऋण।',
      eligibility_en: 'Via Rural Cooperative Banks & RRBs', phone: '022 26539895', url: 'https://nabard.org'
    },
    {
      id: 4, bank: 'TN Coop', icon: '🤝', color: '#7b1fa2',
      name_en: 'TN Co-op Short Term Crop Loan', name_ta: 'TN கூட்டுறவு குறுகிய கால பயிர் கடன்', name_hi: 'TN सहकारी अल्पकालिक फसल ऋण',
      rate: 4, max: 150000, tenure: 1,
      desc_en: 'Very low interest crop loans via Tamil Nadu Co-operative Banks. Paddy, groundnut, sugarcane eligible.',
      desc_ta: 'தமிழக கூட்டுறவு வங்கிகள் மூலம் மிகக் குறைந்த வட்டியில் பயிர் கடன். நெல், நிலக்கடலை, கரும்பு தகுதி.',
      desc_hi: 'TN सहकारी बैंकों के माध्यम से बहुत कम ब्याज पर फसल ऋण। धान, मूंगफली, गन्ना पात्र।',
      eligibility_en: 'TN farmers with Adangal (land record)', phone: '044 25368200', url: 'https://tncoopbank.com'
    }
  ];

  const subsidies = [
    { id: 1, type: 'Irrigation', pct: '100%', name_en: 'Micro-Irrigation Subsidy Scheme', name_ta: 'நுண்நீர்ப்பாசன மானியத் திட்டம்', name_hi: 'सूक्ष्म सिंचाई योजना', desc_en: '100% subsidy for small and marginal farmers, 75% for other farmers to install drip and sprinkler kits.', desc_ta: 'சிறு மற்றும் குறு விவசாயிகளுக்கு 100% மற்றும் இதர விவசாயிகளுக்கு 75% சொட்டுநீர்/தெளிப்புநீர் பாசன மானியம்.', desc_hi: 'ड्रिप और स्प्रिंकलर लगाने के लिए छोटे-सीमांत किसानों को 100% व अन्य को 75% सब्सिडी।' },
    { id: 2, type: 'Machinery', pct: '50-60%', name_en: 'Agricultural Mechanization Subsidy', name_ta: 'வேளாண் இயந்திரமயமாக்கல் மானியம்', name_hi: 'कृषि यंत्रीकरण सब्सिडी', desc_en: 'Subsidy on purchase of tractors, power tillers, rotavators, and harvesters from registered dealers.', desc_ta: 'பதிவுசெய்யப்பட்ட விற்பனையாளர்களிடம் டிராக்டர், பவர் டில்லர் மற்றும் அறுவடை இயந்திரங்கள் வாங்க 50% முதல் 60% மானியம்.', desc_hi: 'ट्रैक्टर, रोटावेटर और कंबाइन हार्वेस्टर की खरीद पर 50-60% तक की छूट।' },
    { id: 3, type: 'Fertilizers', pct: 'Direct Subsidized', name_en: 'Fertilizer & Nutrient Subsidy', name_ta: 'உரங்கள் மற்றும் ஊட்டச்சத்து மானியம்', name_hi: 'उर्वरक एवं पोषक तत्व सब्सिडी', desc_en: 'Neem-coated Urea, DAP, and Potash distributed at government-subsidized rates through cooperative depots.', desc_ta: 'கூட்டுறவு சங்கங்கள் மூலமாக வேப்ப எண்ணெய் பூசிய யூரியா, DAP மற்றும் பொட்டாஷ் மானிய விலையில் விநியோகம்.', desc_hi: 'सहकारी समितियों के माध्यम से रियायती दरों पर नीम कोटेड यूरिया, डीएपी और पोटाश का वितरण।' },
    { id: 4, type: 'Solar Energy', pct: '70%', name_en: 'Solar Powered Pump sets Scheme', name_ta: 'சூரியசக்தி பம்ப் செட்டுகள் திட்டம்', name_hi: 'सौर ऊर्जा संचालित पंप सेट योजना', desc_en: 'Provision of solar water pumping systems (5HP to 10HP) with 70% state/central combined subsidy.', desc_ta: 'மாநில/மத்திய அரசுகளின் 70% மானியத்துடன் 5HP முதல் 10HP வரையிலான சூரியசக்தி பம்ப் செட்டுகள் அமைத்தல்.', desc_hi: '70% संयुक्त सब्सिडी के साथ सौर जल पंपिंग प्रणाली (5HP से 10HP) की स्थापना।' }
  ];

  const centralSchemes = [
    { id: 1, code: 'PM-KISAN', name_en: 'PM Kisan Samman Nidhi', name_ta: 'பிரதான் மந்திரி கிசான் சம்மான் நிதி', name_hi: 'पीएम किसान सम्मान निधि', desc_en: 'Direct income support of ₹6,000 per year in three equal installments of ₹2,000 directly to bank accounts.', desc_ta: 'விவசாயிகளின் கணக்கில் நேரடியாக ஆண்டுக்கு ₹6,000 (தலா ₹2,000 வீதம் 3 தவணைகள்) செலுத்தும் திட்டம்.', desc_hi: 'सालाना ₹6,000 की प्रत्यक्ष आय सहायता, ₹2,000 की तीन किश्तों में सीधे बैंक खातों में।' },
    { id: 2, code: 'e-NAM', name_en: 'Electronic National Agriculture Market', name_ta: 'தேசிய மின்னணு வேளாண் சந்தை (e-NAM)', name_hi: 'राष्ट्रीय कृषि बाजार (e-NAM)', desc_en: 'Online trading portal network linking existing APMC mandis to create a unified national market for commodities.', desc_ta: 'விவசாயிகள் தங்களின் விளைபொருட்களை ஆன்லைன் மூலம் ஏலம் விட்டு விற்க உதவும் ஒருங்கிணைந்த மின்-சந்தை.', desc_hi: 'कृषि उपज के लिए एकीकृत राष्ट्रीय बाजार बनाने हेतु ऑनलाइन ट्रेडिंग पोर्टल।' },
    { id: 3, code: 'SHC', name_en: 'Soil Health Card Scheme', name_ta: 'மண் வள அட்டை திட்டம்', name_hi: 'मृदा स्वास्थ्य कार्ड योजना', desc_en: 'Provides customized soil nutrient status cards to crop growers every 2 years containing dose recommendations.', desc_ta: 'விவசாயிகளுக்கு அவர்களின் மண் தரம் மற்றும் உர பரிந்துரைகள் அடங்கிய மண் வள அட்டை 2 ஆண்டுகளுக்கு ஒருமுறை வழங்கப்படுகிறது.', desc_hi: 'किसानों को उनकी मिट्टी के पोषक तत्वों की स्थिति और उर्वरक सिफारिशों की जानकारी देने वाला कार्ड।' },
    { id: 4, code: 'PMKSY', name_en: 'PM Krishi Sinchayee Yojana', name_ta: 'பிரதான் மந்திரி கிருஷி சிஞ்சாயி யோஜனா', name_hi: 'पीएम कृषि सिंचाई योजना', desc_en: 'Focuses on "Har Khet Ko Pani" and "Per Drop More Crop" to improve water-use efficiency at farm level.', desc_ta: '"துளி நீரில் அதிக விளைச்சல்" மற்றும் பாசன நீர் ஆதாரங்களை மேம்படுத்துவதை முதன்மையாகக் கொண்ட திட்டம்.', desc_hi: '"हर खेत को पानी" और "प्रति बूंद अधिक फसल" के साथ खेत स्तर पर जल उपयोग दक्षता बढ़ाना।' },
    { id: 5, code: 'NHM', name_en: 'National Horticulture Mission', name_ta: 'தேசிய தோட்டக்கலை இயக்கம்', name_hi: 'राष्ट्रीय बागवानी मिशन', desc_en: 'Promotes holistic growth of horticulture sector, covering fruits, vegetables, flowers, spices, and coconut.', desc_ta: 'பழங்கள், காய்கறிகள், பூக்கள் மற்றும் நறுமணப் பயிர்களின் உற்பத்தியைப் பெருக்க நிதியுதவி வழங்கும் திட்டம்.', desc_hi: 'फलों, सब्जियों, फूलों और मसालों सहित बागवानी क्षेत्र के समग्र विकास को बढ़ावा देना।' }
  ];

  const stateSchemes = [
    { id: 101, name_en: 'TN Kalaignar All Village Agri Development', name_ta: 'கலைஞரின் அனைத்து கிராம ஒருங்கிணைந்த வேளாண் வளர்ச்சி திட்டம்', name_hi: 'तमिलनाडु कलैग्नार एकीकृत ग्राम कृषि विकास योजना', desc_en: 'Fallow land development, conversion to cultivable lands, distribution of coconut seedlings and farm equipment.', desc_ta: 'விவசாய தரிசு நிலங்களை விளைநிலங்களாக மாற்றுதல், இலவச தென்னங்கன்றுகள் மற்றும் இடுபொருட்கள் விநியோகம்.', desc_hi: 'परती भूमि विकास, नारियल के पौधे और कृषि उपकरण वितरण।' },
    { id: 102, name_en: 'TN Dairy Development & Fodder Scheme', name_ta: 'தமிழக பால்வள மற்றும் தீவன அபிவிருத்தி திட்டம்', name_hi: 'तमिलनाडु डेयरी विकास एवं चारा योजना', desc_en: 'Subsidized loan for buying milch cows, establishment of automated milk collection units, and fodder seeds.', desc_ta: 'கறவை மாடுகள் வாங்குவதற்கு மானியத்துடன் கூடிய கடன், பால் கூட்டுறவு சங்கங்கள் அமைத்தல் மற்றும் தீவன விதைகள் விநியோகம்.', desc_hi: 'दुधारू गायों की खरीद के लिए रियायती ऋण, स्वचालित दुग्ध संग्रह इकाइयों की स्थापना।' },
    { id: 103, name_en: 'TN Fishermen Welfare & Pond Subsidy', name_ta: 'தமிழக மீனவர் நலன் மற்றும் மீன்வளர்ப்பு குளம் மானியம்', name_hi: 'तमिलनाडु मछुआरा कल्याण एवं तालाब सब्सिडी', desc_en: 'Incentives for setting up inland farm ponds for aquaculture, subsidized diesel for boats, and cage farming setups.', desc_ta: 'உள்நாட்டு மீன் வளர்ப்பு குளங்கள் அமைக்க 50% மானியம், மீன்பிடி படகுகளுக்கு மானிய விலையில் டீசல் வழங்குதல்.', desc_hi: 'मछली पालन के लिए अंतर्देशीय कृषि तालाबों की स्थापना हेतु सब्सिडी।' }
  ];

  const insurancePlans = [
    {
      id: 1, provider: 'PMFBY / AIC', color: '#1e88e5',
      name_en: 'PM Fasal Bima Yojana (Crop Insurance)', name_ta: 'பிரதான் மந்திரி பயிர் காப்பீட்டுத் திட்டம்', name_hi: 'प्रधानमंत्री फसल बीमा योजना',
      premium_en: 'Kharif: 2.0% | Rabi: 1.5% | Commercial: 5.0%',
      desc_en: 'Comprehensive financial protection against non-preventable natural risks from pre-sowing to post-harvest.',
      desc_ta: 'பயிர் விதைப்பு முதல் அறுவடை வரை இயற்கை பேரிடர்களால் ஏற்படும் இழப்புகளுக்கு முழுமையான நிதிப் பாதுகாப்பு.',
      desc_hi: 'बुवाई से पहले से लेकर कटाई के बाद तक प्राकृतिक जोखिमों के खिलाफ व्यापक वित्तीय सुरक्षा।'
    },
    {
      id: 2, provider: 'WBCIS', color: '#e65100',
      name_en: 'Weather Based Crop Insurance Scheme', name_ta: 'வானிலை சார்ந்த பயிர் காப்பீட்டுத் திட்டம்', name_hi: 'मौसम आधारित फसल बीमा योजना',
      premium_en: '2.5% to 5.0% based on actuarial rates',
      desc_en: 'Protects against crop damage due to weather extremes like deficient rainfall, excess humidity, frost.',
      desc_ta: 'மழை பற்றாக்குறை, அதிகப்படியான வெயில், பனிப்பொழிவு போன்ற வானிலை மாற்றங்களால் ஏற்படும் பயிர் இழப்பீடு.',
      desc_hi: 'कम वर्षा, अत्यधिक नमी, पाला जैसी मौसमी प्रतिकूलताओं के कारण होने वाले नुकसान की भरपाई।'
    }
  ];

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <Landmark size={36} className="text-success" />
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>
            {lbl('Banking, Loans & Government Schemes', 'வங்கி, கடன்கள் & அரசு திட்டங்கள்', 'बैंकिंग, ऋण और सरकारी योजनाएं')}
          </h2>
          <p className="text-secondary small mb-0">
            {lbl('A unified center for KCC, Subsidies, Welfare schemes & Crop Insurance', 'விவசாயிகளுக்கான KCC, மானியங்கள், நலத்திட்டங்கள் & பயிர் காப்பீடு', 'किसानों के लिए KCC, सब्सिडी, कल्याणकारी योजनाएं और फसल बीमा')}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="d-flex flex-wrap gap-2 mb-4 border-bottom border-secondary border-opacity-10 pb-3">
        {[
          { id: 'banking', label: lbl('Banking & Loans', 'வங்கி மற்றும் கடன்கள்', 'बैंकिंग और ऋण'), icon: CreditCard },
          { id: 'subsidies', label: lbl('Subsidies', 'மானியங்கள்', 'सब्सिडी'), icon: Percent },
          { id: 'schemes', label: lbl('Welfare Schemes', 'அரசு நலத்திட்டங்கள்', 'कल्याणकारी योजनाएं'), icon: Award },
          { id: 'insurance', label: lbl('Crop Insurance', 'பயிர் காப்பீடு', 'फसल बीमा'), icon: ShieldCheck }
        ].map(t => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`btn btn-sm px-4 py-2 rounded-pill d-flex align-items-center gap-2 transition-all ${activeTab === t.id ? 'btn-success' : 'btn-outline-secondary'}`}
              style={{ fontSize: '13px' }}
            >
              <Icon size={14} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="row g-4">
        {/* Left Column: Information List */}
        <div className="col-lg-8">
          {/* TAB 1: BANKING & LOANS */}
          {activeTab === 'banking' && (
            <div className="glass-panel p-4">
              <h5 className="fw-bold mb-4 text-white d-flex align-items-center gap-2">
                <CreditCard size={20} className="text-success" />
                <span>{lbl('Cooperative Agricultural Loans & Kisan Credit Cards', 'கூட்டுறவு வேளாண் கடன்கள் & கிசான் அட்டை', 'सहकारी कृषि ऋण और किसान क्रेडिट कार्ड')}</span>
              </h5>
              <div className="d-flex flex-column gap-3">
                {loanProducts.map(l => (
                  <div key={l.id} className="glass-panel p-3" style={{ borderLeft: `3px solid ${l.color}` }}>
                    <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                      <div className="d-flex align-items-center gap-2">
                        <span className="fs-4">{l.icon}</span>
                        <div>
                          <span className="badge rounded-pill px-2 py-0.5 me-1" style={{ background: `${l.color}20`, color: l.color, fontSize: '10px' }}>{l.bank}</span>
                          <h6 className="fw-bold mb-0 mt-1 text-white">{lbl(l.name_en, l.name_ta, l.name_hi)}</h6>
                        </div>
                      </div>
                      <div className="d-flex gap-4 text-center align-items-center" style={{ fontSize: '12px' }}>
                        <div>
                          <span className="text-secondary d-block">{lbl('Rate', 'வட்டி', 'दर')}</span>
                          <span className="fw-bold text-success">{l.rate}%</span>
                        </div>
                        <div>
                          <span className="text-secondary d-block">{lbl('Max Limit', 'அதிக வரம்பு', 'अधिकतम सीमा')}</span>
                          <span className="text-white fw-bold">₹{(l.max/100000).toFixed(1)}L+</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-secondary small mt-2 mb-3">{lbl(l.desc_en, l.desc_ta, l.desc_hi)}</p>
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pt-2 border-top border-secondary border-opacity-10 small">
                      <span className="text-secondary"><strong>Eligibility:</strong> {l.eligibility_en}</span>
                      <div className="d-flex gap-2">
                        <a href={`tel:${l.phone}`} className="btn btn-sm btn-outline-success py-1 px-3 rounded-pill d-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                          <Phone size={11} /> {l.phone}
                        </a>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary py-1 px-3 rounded-pill d-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
                          <ExternalLink size={11} /> {lbl('Apply', 'விண்ணப்பி', 'आवेदन')}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: SUBSIDIES */}
          {activeTab === 'subsidies' && (
            <div className="glass-panel p-4">
              <h5 className="fw-bold mb-4 text-white d-flex align-items-center gap-2">
                <Percent size={20} className="text-success" />
                <span>{lbl('Central & State Agriculture Subsidies', 'மத்திய & மாநில அரசு மானியங்கள்', 'केंद्र और राज्य कृषि सब्सिडी')}</span>
              </h5>
              <div className="row g-3">
                {subsidies.map(s => (
                  <div key={s.id} className="col-md-6">
                    <div className="glass-panel p-3 h-100 d-flex flex-column justify-content-between border-secondary border-opacity-10">
                      <div>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="badge bg-success bg-opacity-10 text-success text-uppercase font-monospace" style={{ fontSize: '9px' }}>{s.type}</span>
                          <span className="fw-bold text-success fs-5">{s.pct}</span>
                        </div>
                        <h6 className="fw-bold text-white mb-2">{lbl(s.name_en, s.name_ta, s.name_hi)}</h6>
                        <p className="text-secondary small mb-3">{lbl(s.desc_en, s.desc_ta, s.desc_hi)}</p>
                      </div>
                      <a href="https://agri.tn.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-glass text-center w-100" style={{ fontSize: '11px' }}>
                        {lbl('Check Eligibility & Apply', 'தகுதி சரிபார்த்து விண்ணப்பி', 'योग्यता जांचें और आवेदन')}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WELFARE SCHEMES */}
          {activeTab === 'schemes' && (
            <div className="d-flex flex-column gap-4">
              {/* Central Schemes */}
              <div className="glass-panel p-4">
                <h5 className="fw-bold mb-3 text-white d-flex align-items-center gap-2">
                  <Award size={20} className="text-success" />
                  <span>{lbl('Central Government Welfare Schemes', 'மத்திய அரசு நலத்திட்டங்கள்', 'केंद्र सरकार की कल्याणकारी योजनाएं')}</span>
                </h5>
                <div className="d-flex flex-column gap-3">
                  {centralSchemes.map(s => (
                    <div key={s.id} className="p-3 rounded-4" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="badge bg-success bg-opacity-10 text-success font-monospace" style={{ fontSize: '10px' }}>{s.code}</span>
                        <a href="https://pmkisan.gov.in" target="_blank" rel="noopener noreferrer" className="text-success small text-decoration-none d-flex align-items-center gap-1" style={{ fontSize: '12px' }}>
                          <span>{lbl('Official Portal', 'அதிகாரப்பூர்வ தளம்', 'आधिकारिक पोर्टल')}</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                      <h6 className="fw-bold text-white mb-1">{lbl(s.name_en, s.name_ta, s.name_hi)}</h6>
                      <p className="text-secondary small mb-0">{lbl(s.desc_en, s.desc_ta, s.desc_hi)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* State Schemes */}
              <div className="glass-panel p-4">
                <h5 className="fw-bold mb-3 text-white d-flex align-items-center gap-2">
                  <Award size={20} className="text-success" />
                  <span>{lbl('Tamil Nadu State Farmer Welfare Schemes', 'தமிழக அரசு விவசாய நலத்திட்டங்கள்', 'तमिलनाडु राज्य किसान कल्याण योजनाएं')}</span>
                </h5>
                <div className="d-flex flex-column gap-3">
                  {stateSchemes.map(s => (
                    <div key={s.id} className="p-3 rounded-4" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                      <h6 className="fw-bold text-white mb-1">{lbl(s.name_en, s.name_ta, s.name_hi)}</h6>
                      <p className="text-secondary small mb-0">{lbl(s.desc_en, s.desc_ta, s.desc_hi)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CROP INSURANCE */}
          {activeTab === 'insurance' && (
            <div className="glass-panel p-4">
              <h5 className="fw-bold mb-4 text-white d-flex align-items-center gap-2">
                <ShieldCheck size={20} className="text-success" />
                <span>{lbl('National Crop Yield & Weather Insurance Coverages', 'பயிர் மற்றும் வானிலை காப்பீடுகள்', 'राष्ट्रीय फसल उपज और मौसम बीमा कवरेज')}</span>
              </h5>
              <div className="d-flex flex-column gap-3">
                {insurancePlans.map(ins => (
                  <div key={ins.id} className="glass-panel p-3" style={{ borderLeft: `3px solid ${ins.color}` }}>
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                      <span className="badge rounded-pill px-2 py-0.5" style={{ background: `${ins.color}20`, color: ins.color, fontSize: '10px' }}>{ins.provider}</span>
                      <span className="text-success fw-bold small">Premium Rate: {ins.premium_en}</span>
                    </div>
                    <h6 className="fw-bold text-white mt-2 mb-2">{lbl(ins.name_en, ins.name_ta, ins.name_hi)}</h6>
                    <p className="text-secondary small mb-3">{lbl(ins.desc_en, ins.desc_ta, ins.desc_hi)}</p>
                    <div className="d-flex justify-content-end gap-2 border-top border-secondary border-opacity-10 pt-3">
                      <a href="https://pmfby.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-success rounded-pill px-3" style={{ fontSize: '11px' }}>
                        {lbl('Check Premium & Register', 'காப்பீடு பதிவு செய்', 'बीमा पंजीकरण')} →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Dynamic Tools (EMI & Loan Eligibility Calculators) */}
        <div className="col-lg-4">
          {/* Section 1: Loan Eligibility Calculator */}
          <div className="glass-panel p-4 mb-4">
            <h5 className="fw-bold mb-4 text-white d-flex align-items-center gap-2">
              <CheckCircle size={18} className="text-success" />
              <span>{lbl('KCC Credit & Eligibility Estimator', 'KCC கடன் தகுதி கால்குலேட்டர்', 'KCC ऋण योग्यता कैलकुलेटर')}</span>
            </h5>
            <form onSubmit={checkEligibility}>
              <div className="mb-3">
                <label className="form-label text-secondary small">{lbl('Farm Land Size (Acres)', 'விவசாய நிலத்தின் அளவு (ஏக்கர்)', 'कृषि भूमि का आकार (एकड़)')}</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={landSize}
                  onChange={e => setLandSize(e.target.value)}
                  className="form-control glass-input shadow-none"
                  placeholder="e.g. 2.5"
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-secondary small">{lbl('Current Cultivation Crop', 'தற்போதைய சாகுபடி பயிர்', 'वर्तमान खेती की फसल')}</label>
                <select
                  value={cropType}
                  onChange={e => setCropType(e.target.value)}
                  className="form-select glass-input shadow-none"
                >
                  <option value="Paddy" className="bg-dark text-white">Paddy (Rice)</option>
                  <option value="Sugarcane" className="bg-dark text-white">Sugarcane</option>
                  <option value="Banana" className="bg-dark text-white">Banana</option>
                  <option value="Turmeric" className="bg-dark text-white">Turmeric</option>
                  <option value="Coconut" className="bg-dark text-white">Coconut</option>
                </select>
              </div>
              <button type="submit" className="btn btn-glass w-100 py-2.5">
                {lbl('Check Loan Limit', 'கடன் வரம்பு சரிபார்', 'ऋण सीमा जांचें')}
              </button>
            </form>

            {eligibilityResult && (
              <div className="rounded-4 p-3 mt-4" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="text-center">
                  <div className="text-secondary small">{lbl('Estimated Credit Limit', 'மதிப்பிடப்பட்ட கடன் வரம்பு', 'अनुमानित ऋण सीमा')}</div>
                  <div className="text-success fw-bold fs-3">₹{eligibilityResult.amount.toLocaleString('en-IN')}</div>
                  <small className="text-secondary d-block mt-2" style={{ fontSize: '11px' }}>
                    <strong>{lbl('Recommended Loan:', 'பரிந்துரைக்கப்படும் கடன்:', 'अनुशंसित ऋण:')}</strong> {eligibilityResult.recommended}
                  </small>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: EMI Calculator */}
          <div className="glass-panel p-4">
            <h5 className="fw-bold mb-4 text-white d-flex align-items-center gap-2">
              <Calculator size={18} className="text-success" />
              <span>{lbl('EMI Loan Calculator', 'EMI கடன் கணக்கீடு', 'EMI ऋण कैलकुलेटर')}</span>
            </h5>
            <form onSubmit={calculateEmi}>
              <div className="mb-3">
                <label className="form-label text-secondary small">{lbl('Loan Amount (₹)', 'கடன் தொகை (₹)', 'ऋण राशि (₹)')}</label>
                <input
                  type="number"
                  required
                  min="1000"
                  value={principal}
                  onChange={e => setPrincipal(e.target.value)}
                  className="form-control glass-input shadow-none"
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-secondary small">{lbl('Interest Rate (% per annum)', 'வட்டி விகிதம் (% ஆண்டுக்கு)', 'ब्याज दर (% प्रतिवर्ष)')}</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={rate}
                  onChange={e => setRate(e.target.value)}
                  className="form-control glass-input shadow-none"
                />
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {[4, 7, 8.5].map(r => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRate(String(r))}
                      className={`btn btn-sm rounded-pill py-0 px-2 ${Number(rate) === r ? 'btn-success' : 'btn-outline-secondary'}`}
                      style={{ fontSize: '11px' }}
                    >
                      {r}%
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label text-secondary small">{lbl('Tenure (Years)', 'கடன் காலம் (ஆண்டுகள்)', 'ऋण अवधि (वर्ष)')}</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="30"
                  value={years}
                  onChange={e => setYears(e.target.value)}
                  className="form-control glass-input shadow-none"
                />
              </div>
              <button type="submit" className="btn btn-glass w-100 py-2.5">
                {lbl('Calculate EMI', 'EMI கணக்கிடு', 'EMI कैलकुलेट करें')}
              </button>
            </form>

            {emi && (
              <div className="rounded-4 p-3 mt-4" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="text-center mb-3">
                  <div className="text-secondary small">{lbl('Monthly EMI Payment', 'மாதாந்திர தவணை (EMI)', 'मासिक EMI भुगतान')}</div>
                  <div className="text-success fw-bold fs-3">₹{emi.toLocaleString('en-IN')}</div>
                </div>
                <hr className="border-secondary border-opacity-20 my-2" />
                <div className="d-flex justify-content-between text-secondary" style={{ fontSize: '12px' }}>
                  <span>{lbl('Principal Amount', 'அசல் தொகை', 'मूलधन राशि')}</span>
                  <span className="text-white">₹{Number(principal).toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between text-secondary mt-1" style={{ fontSize: '12px' }}>
                  <span>{lbl('Total Interest Payable', 'மொத்த வட்டி', 'कुल देय ब्याज')}</span>
                  <span className="text-warning">₹{totalInterest.toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between text-white fw-bold mt-1" style={{ fontSize: '12px' }}>
                  <span>{lbl('Total Amount Payable', 'மொத்த செலுத்த வேண்டிய தொகை', 'कुल देय राशि')}</span>
                  <span className="text-success">₹{(Number(principal) + totalInterest).toLocaleString('en-IN')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankingSchemes;
