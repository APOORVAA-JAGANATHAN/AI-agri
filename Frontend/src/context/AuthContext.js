import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// Translation Dictionary for Multilingual Support
export const translations = {
  en: {
    title: 'AI Smart Agri',
    tagline: 'Transforming Tamil Nadu Agriculture Through AI',
    home: 'Home',
    about: 'About',
    services: 'Services',
    dashboard: 'Dashboard',
    ai_assistant: 'AI Assistant',
    market_prices: 'Market Intelligence',
    weather: 'Weather Intelligence',
    crop_recommend: 'Crop Recommendation',
    disease_detect: 'Disease Detection',
    soil_report: 'Soil Report',
    fertilizer_ai: 'Fertilizer AI',
    export_import: 'Export & Import Hub',
    marketplace: 'Marketplace',
    transport: 'Transportation',
    cold_storage: 'Cold Storage',
    banking: 'Banking & Schemes',
    news: 'News',
    crop_seasons: 'Crop Seasons',
    digital_twin: 'AI Farm Digital Twin',
    calendar: 'Farming Calendar',
    pricing: 'Pricing',
    contact: 'Contact',
    admin_panel: 'Admin Panel',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    profile: 'Profile',
    start_smart: 'Start Smart Farming',
    voice_assistant: 'Voice Assistant',
    district: 'District',
    select_district: 'Select District',
    soil_type: 'Soil Type',
    water_source: 'Water Source',
    season: 'Season',
    expected_profit: 'Expected Profit',
    risk_score: 'Risk Score',
    recommend: 'Recommend',
    dark_mode: 'Dark Mode',
    light_mode: 'Light Mode',
    welcome: 'Welcome back',
    save: 'Save Changes',
    loading: 'Loading...'
  },
  ta: {
    title: 'ஏஐ ஸ்மார்ட் அக்ரி',
    tagline: 'செயற்கை நுண்ணறிவு மூலம் தமிழக விவசாயத்தை மேம்படுத்துதல்',
    home: 'முகப்பு',
    about: 'எங்களைப் பற்றி',
    services: 'சேவைகள்',
    dashboard: 'டேஷ்போர்டு',
    ai_assistant: 'ஏஐ உதவியாளர்',
    market_prices: 'சந்தை விலை விவரம்',
    weather: 'வானிலை தகவல்',
    crop_recommend: 'பயிர் பரிந்துரை',
    disease_detect: 'பயிர் நோய் கண்டறிதல்',
    soil_report: 'மண் பரிசோதனை',
    fertilizer_ai: 'உர மேலாண்மை',
    export_import: 'ஏற்றுமதி & இறக்குமதி',
    marketplace: 'விவசாய சந்தை',
    transport: 'போக்குவரத்து வசதி',
    cold_storage: 'குளிர்பதன கிடங்கு',
    banking: 'வங்கி மற்றும் திட்டங்கள்',
    news: 'செய்திகள்',
    crop_seasons: 'பயிர் பருவங்கள்',
    digital_twin: 'ஏஐ டிஜிட்டல் ட்வின்',
    calendar: 'விவசாய காலண்டர்',
    pricing: 'கட்டணங்கள்',
    contact: 'தொடர்புக்கு',
    admin_panel: 'நிர்வாக குழு',
    login: 'உள்நுழை',
    register: 'பதிவு செய்',
    logout: 'வெளியேறு',
    profile: 'சுயவிவரம்',
    start_smart: 'ஸ்மார்ட் விவசாயத்தை துவங்கு',
    voice_assistant: 'குரல் உதவியாளர்',
    district: 'மாவட்டம்',
    select_district: 'மாவட்டம் தேர்ந்தெடுக்கவும்',
    soil_type: 'மண் வகை',
    water_source: 'நீர் ஆதாரம்',
    season: 'பருவம்',
    expected_profit: 'எதிர்பார்க்கும் லாபம்',
    risk_score: 'ஆபத்து நிலை',
    recommend: 'பரிந்துரை செய்',
    dark_mode: 'டார்க் மோட்',
    light_mode: 'லைட் மோட்',
    welcome: 'மீண்டும் வருக',
    save: 'மாற்றங்களை சேமி',
    loading: 'ஏற்றுகிறது...'
  },
  hi: {
    title: 'एआई स्मार्ट एग्री',
    tagline: 'कृत्रिम बुद्धिमत्ता के माध्यम से तमिलनाडु कृषि को बदलना',
    home: 'होम',
    about: 'हमारे बारे में',
    services: 'सेवाएं',
    dashboard: 'डैशबोर्ड',
    ai_assistant: 'एआई सहायक',
    market_prices: 'बाज़ार मूल्य',
    weather: 'मौसम की जानकारी',
    crop_recommend: 'फसल सिफारिश',
    disease_detect: 'रोग का पता लगाना',
    soil_report: 'मिट्टी की जांच',
    fertilizer_ai: 'उर्वरक एआई',
    export_import: 'आयात और निर्यात',
    marketplace: 'मार्केटप्लेस',
    transport: 'परिवहन',
    cold_storage: 'शीत भंडारण',
    banking: 'बैंकिंग और योजनाएं',
    news: 'समाचार',
    crop_seasons: 'फसल मौसम',
    digital_twin: 'डिजिटल ट्विन',
    calendar: 'खेती कैलेंडर',
    pricing: 'मूल्य निर्धारण',
    contact: 'संपर्क',
    admin_panel: 'एडमिन पैनल',
    login: 'लॉगिन',
    register: 'पंजीकरण',
    logout: 'लॉगआउट',
    profile: 'प्रोफ़ाइल',
    start_smart: 'स्मार्ट खेती शुरू करें',
    voice_assistant: 'आवाज सहायक',
    district: 'जिला',
    select_district: 'जिला चुनें',
    soil_type: 'मिट्टी का प्रकार',
    water_source: 'जल स्रोत',
    season: 'मौसम',
    expected_profit: 'संभावित लाभ',
    risk_score: 'जोखिम स्कोर',
    recommend: 'सिफारिश करें',
    dark_mode: 'डार्क मोड',
    light_mode: 'लाइट मोड',
    welcome: 'स्वागत है',
    save: 'बदलाव सहेजें',
    loading: 'लोड हो रहा है...'
  },
  te: {
    title: 'ఏఐ స్మార్ట్ అగ్రి',
    tagline: 'కృత్రిమ మేధస్సు ద్వారా తమిళనాడు వ్యవసాయాన్ని మార్చడం',
    home: 'హోమ్',
    about: 'గురించి',
    services: 'సేవలు',
    dashboard: 'డాష్‌బోర్డ్',
    ai_assistant: 'ఏఐ అసిస్టెంట్',
    market_prices: 'మార్కెట్ ధరలు',
    weather: 'వాతావరణ సమాచారం',
    crop_recommend: 'పంటల సిఫార్సు',
    disease_detect: 'తెగుళ్ల గుర్తింపు',
    soil_report: 'నేల నివేదిక',
    fertilizer_ai: 'ఎరువుల ఏఐ',
    export_import: 'ఎగుమతి & దిగుమతి',
    marketplace: 'మార్కెట్‌ప్లేస్',
    transport: 'రవాణా సౌకర్యం',
    cold_storage: 'కోల్డ్ స్టోరేజ్',
    banking: 'బ్యాంకింగ్ & పథకాలు',
    news: 'వార్తలు',
    crop_seasons: 'పంట కాలాలు',
    digital_twin: 'డిజిటల్ ట్విన్',
    calendar: 'వ్యవసాయ క్యాలెండర్',
    pricing: 'ధరలు',
    contact: 'సంప్రదించండి',
    admin_panel: 'అడ్మిన్ ప్యానెల్',
    login: 'లాగిన్',
    register: 'నమోదు చేయండి',
    logout: 'లాగౌట్',
    profile: 'ప్రొఫైల్',
    start_smart: 'స్మార్ట్ వ్యవసాయం ప్రారంభించండి',
    voice_assistant: 'వాయిస్ అసిస్టెంట్',
    district: 'జిల్లా',
    select_district: 'జిల్లా ఎంచుకోండి',
    soil_type: 'నేల రకం',
    water_source: 'నీటి వనరు',
    season: 'సీజన్',
    expected_profit: 'ఆశించే లాభం',
    risk_score: 'ప్రమాద తీవ్రత',
    recommend: 'సిఫార్సు చేయి',
    dark_mode: 'డార్క్ మోడ్',
    light_mode: 'లైట్ మోడ్',
    welcome: 'స్వాగతం',
    save: 'మార్పులు సేవ్ చేయి',
    loading: 'లోడ్ అవుతోంది...'
  },
  ml: {
    title: 'എഐ സ്മാർട്ട് അഗ്രി',
    tagline: 'കൃത്രിമ ബുദ്ധിയിലൂടെ തമിഴ്നാട് കൃഷിയെ മാറ്റുന്നു',
    home: 'ഹോം',
    about: 'ഞങ്ങളെക്കുറിച്ച്',
    services: 'സേവനങ്ങൾ',
    dashboard: 'ഡാഷ്‌ബോർഡ്',
    ai_assistant: 'എഐ അസിസ്റ്റന്റ്',
    market_prices: 'വിപണി വിലവിവരങ്ങൾ',
    weather: 'കാലാവസ്ഥ വിവരം',
    crop_recommend: 'വിള ശുപാർശ',
    disease_detect: 'രോഗം കണ്ടെത്തൽ',
    soil_report: 'മണ്ണ് പരിശോധന',
    fertilizer_ai: 'വള പ്രയോഗം',
    export_import: 'കയറ്റുമതി & ഇറക്കുമതി',
    marketplace: 'വിപണി',
    transport: 'ഗതാഗതം',
    cold_storage: 'കോൾഡ് സ്റ്റോറേജ്',
    banking: 'ബാങ്കിംഗ് & പദ്ധതികൾ',
    news: 'വാർത്തകൾ',
    crop_seasons: 'വിള സീസണുകൾ',
    digital_twin: 'ഡിജിറ്റൽ ട്വിൻ',
    calendar: 'കൃഷി കലണ്ടർ',
    pricing: 'നിരക്കുകൾ',
    contact: 'ബന്ധപ്പെടുക',
    admin_panel: 'അഡ്മിൻ പാനൽ',
    login: 'ലോഗിൻ',
    register: 'രജിസ്റ്റർ ചെയ്യുക',
    logout: 'ലോഗൗട്ട്',
    profile: 'പ്രൊഫൈൽ',
    start_smart: 'സ്മാർട്ട് കൃഷി ആരംഭിക്കുക',
    voice_assistant: 'വോയ്സ് അസിസ്റ്റന്റ്',
    district: 'ജില്ല',
    select_district: 'ജില്ല തിരഞ്ഞെടുക്കുക',
    soil_type: 'മണ്ണ് ഇനം',
    water_source: 'ജല സ്രോതസ്സ്',
    season: 'വിളവെടുപ്പ് കാലം',
    expected_profit: 'പ്രതീക്ഷിക്കുന്ന ലാഭം',
    risk_score: 'അപകടസാധ്യത',
    recommend: 'ശുപാർശ ചെയ്യുക',
    dark_mode: 'ഡാർക്ക് മോഡ്',
    light_mode: 'ലൈറ്റ് മോഡ്',
    welcome: 'സ്വാഗതം',
    save: 'മാറ്റങ്ങൾ സൂക്ഷിക്കുക',
    loading: 'ലഭ്യമാക്കുന്നു...'
  },
  kn: {
    title: 'ಎಐ ಸ್ಮಾರ್ಟ್ ಅಗ್ರಿ',
    tagline: 'ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆಯ ಮೂಲಕ ತಮಿಳುನಾಡು ಕೃಷಿ ರೂಪಾಂತರ',
    home: 'ಮುಖಪುಟ',
    about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    services: 'ಸೇವೆಗಳು',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    ai_assistant: 'ಎಐ ಸಹಾಯಕ',
    market_prices: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
    weather: 'ಹವಾಮಾನ ಮಾಹಿತಿ',
    crop_recommend: 'ಬೆಳೆ ಶಿಫಾರಸು',
    disease_detect: 'ರೋಗ ಪತ್ತೆಹಚ್ಚುವಿಕೆ',
    soil_report: 'ಮಣ್ಣು ವರದಿ',
    fertilizer_ai: 'ಗೊಬ್ಬರ ಎಐ',
    export_import: 'ರಫ್ತು ಮತ್ತು ಆಮದು',
    marketplace: 'ಮಾರುಕಟ್ಟೆ',
    transport: 'ಸಾರಿಗೆ',
    cold_storage: 'ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್',
    banking: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಯೋಜನೆಗಳು',
    news: 'ಸುದ್ದಿ',
    crop_seasons: 'ಬೆಲೆ ಹಂಗಾಮುಗಳು',
    digital_twin: 'ಡಿಜಿಟಲ್ ಟ್ವಿನ್',
    calendar: 'ಕೃಷಿ ಕ್ಯಾಲೆಂಡರ್',
    pricing: 'ದರಗಳು',
    contact: 'ಸಂಪರ್ಕಿಸಿ',
    admin_panel: 'ಅಡ್ಮಿನ್ ಪ್ಯಾನಲ್',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    logout: 'ಲಾಗೌಟ್',
    profile: 'ಪ್ರೊಫೈಲ್',
    start_smart: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಪ್ರಾರಂಭಿಸಿ',
    voice_assistant: 'ಧ್ವನಿ ಸಹಾಯಕ',
    district: 'ಜಿಲ್ಲೆ',
    select_district: 'ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ',
    soil_type: 'ಮಣ್ಣಿನ ಪ್ರಕಾರ',
    water_source: 'ನೀರಿನ ಮೂಲ',
    season: 'ಋತುಮಾನ',
    expected_profit: 'ನಿರೀಕ್ಷಿತ ಲಾಭ',
    risk_score: 'ಅಪಾಯ ಸ್ಕೋರ್',
    recommend: 'ಶಿಫಾರಸು ಮಾಡಿ',
    dark_mode: 'ಡಾರ್ಕ್ ಮೋಡ್',
    light_mode: 'ಲೈಟ್ ಮೋಡ್',
    welcome: 'ಸ್ವಾಗತ',
    save: 'ಬದಲಾವಣೆ ಉಳಿಸಿ',
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...'
  },
  mr: {
    title: 'एआय स्मार्ट अॅग्री',
    tagline: 'कृत्रिम बुद्धिमत्तेद्वारे तामिळनाडू शेतीचे रूपांतर',
    home: 'मुखपृष्ठ', about: 'आमच्याबद्दल', services: 'सेवा', dashboard: 'डॅशबोर्ड',
    ai_assistant: 'एआय सहाय्यक', market_prices: 'बाजार भाव', weather: 'हवामान',
    crop_recommend: 'पीक शिफारस', disease_detect: 'रोग शोध', soil_report: 'माती अहवाल',
    fertilizer_ai: 'खत एआय', export_import: 'निर्यात आणि आयात', marketplace: 'बाजारपेठ',
    transport: 'वाहतूक', cold_storage: 'शीत साठवण', banking: 'बँकिंग आणि योजना',
    news: 'बातम्या', crop_seasons: 'पीक हंगाम', digital_twin: 'डिजिटल ट्विन',
    calendar: 'शेती दिनदर्शिका', pricing: 'दर', contact: 'संपर्क',
    admin_panel: 'व्यवस्थापक पॅनेल', login: 'लॉगिन', register: 'नोंदणी',
    logout: 'बाहेर पडा', profile: 'प्रोफाइल', start_smart: 'स्मार्ट शेती सुरू करा',
    voice_assistant: 'आवाज सहाय्यक', district: 'जिल्हा', select_district: 'जिल्हा निवडा',
    soil_type: 'माती प्रकार', water_source: 'पाण्याचा स्रोत', season: 'हंगाम',
    expected_profit: 'अपेक्षित नफा', risk_score: 'जोखीम गुण', recommend: 'शिफारस करा',
    dark_mode: 'डार्क मोड', light_mode: 'लाइट मोड', welcome: 'स्वागत आहे',
    save: 'बदल जतन करा', loading: 'लोड होत आहे...'
  },
  bn: {
    title: 'এআই স্মার্ট অ্যাগ্রি',
    tagline: 'কৃত্রিম বুদ্ধিমত্তার মাধ্যমে তামিলনাড়ু কৃষির রূপান্তর',
    home: 'হোম', about: 'আমাদের সম্পর্কে', services: 'সেবা', dashboard: 'ড্যাশবোর্ড',
    ai_assistant: 'এআই সহকারী', market_prices: 'বাজার মূল্য', weather: 'আবহাওয়া',
    crop_recommend: 'ফসল সুপারিশ', disease_detect: 'রোগ সনাক্তকরণ', soil_report: 'মাটি প্রতিবেদন',
    fertilizer_ai: 'সার এআই', export_import: 'রপ্তানি ও আমদানি', marketplace: 'বাজার',
    transport: 'পরিবহন', cold_storage: 'শীতল সংগ্রহ', banking: 'ব্যাংকিং ও প্রকল্প',
    news: 'সংবাদ', crop_seasons: 'ফসল মৌসুম', digital_twin: 'ডিজিটাল টুইন',
    calendar: 'কৃষি ক্যালেন্ডার', pricing: 'মূল্য', contact: 'যোগাযোগ',
    admin_panel: 'অ্যাডমিন প্যানেল', login: 'লগইন', register: 'নিবন্ধন',
    logout: 'লগআউট', profile: 'প্রোফাইল', start_smart: 'স্মার্ট চাষ শুরু করুন',
    voice_assistant: 'ভয়েস সহকারী', district: 'জেলা', select_district: 'জেলা নির্বাচন করুন',
    soil_type: 'মাটির ধরন', water_source: 'জলের উৎস', season: 'মৌসুম',
    expected_profit: 'প্রত্যাশিত লাভ', risk_score: 'ঝুঁকি স্কোর', recommend: 'সুপারিশ করুন',
    dark_mode: 'ডার্ক মোড', light_mode: 'লাইট মোড', welcome: 'স্বাগতম',
    save: 'পরিবর্তন সংরক্ষণ করুন', loading: 'লোড হচ্ছে...'
  },
  gu: {
    title: 'AI સ્માર્ટ અગ્રિ',
    tagline: 'કૃત્રિમ બુદ્ધિ દ્વારા તામિલનાડુ ખેતીનું રૂપાંતર',
    home: 'હોમ', about: 'અમારા વિશે', services: 'સેવાઓ', dashboard: 'ડેશબોર્ડ',
    ai_assistant: 'AI સહાયક', market_prices: 'બજાર ભાવ', weather: 'હવામાન',
    crop_recommend: 'પાક ભલામણ', disease_detect: 'રોગ શોધ', soil_report: 'માટી અહેવાલ',
    fertilizer_ai: 'ખાતર AI', export_import: 'નિકાસ અને આયાત', marketplace: 'બજાર',
    transport: 'પરિવહન', cold_storage: 'ઠંડુ સ્ટોરેજ', banking: 'બૅન્કિંગ અને યોજનાઓ',
    news: 'સમાચાર', crop_seasons: 'પાક ઋતુ', digital_twin: 'ડિજિટલ ટ્વિન',
    calendar: 'ખેતી કૅલેન્ડર', pricing: 'દર', contact: 'સંપર્ક',
    admin_panel: 'એડમિન પૅનલ', login: 'લૉગિન', register: 'નોંધણી',
    logout: 'લૉગઆઉટ', profile: 'પ્રોફાઇલ', start_smart: 'સ્માર્ટ ખેતી શરૂ કરો',
    voice_assistant: 'અવાજ સહાયક', district: 'જિલ્લો', select_district: 'જિલ્લો પસંદ કરો',
    soil_type: 'માટીનો પ્રકાર', water_source: 'પાણીનો સ્ત્રોત', season: 'ઋતુ',
    expected_profit: 'અપેક્ષિત નફો', risk_score: 'જોખમ સ્કોર', recommend: 'ભલામણ કરો',
    dark_mode: 'ડાર્ક મોડ', light_mode: 'લાઇટ મોડ', welcome: 'સ્વાગત છે',
    save: 'ફેરફારો સાચવો', loading: 'લોડ થઈ રહ્યું છે...'
  },
  pa: {
    title: 'AI ਸਮਾਰਟ ਐਗਰੀ',
    tagline: 'ਨਕਲੀ ਬੁੱਧੀ ਦੁਆਰਾ ਤਾਮਿਲਨਾਡੂ ਖੇਤੀ ਦਾ ਰੂਪਾਂਤਰ',
    home: 'ਹੋਮ', about: 'ਸਾਡੇ ਬਾਰੇ', services: 'ਸੇਵਾਵਾਂ', dashboard: 'ਡੈਸ਼ਬੋਰਡ',
    ai_assistant: 'AI ਸਹਾਇਕ', market_prices: 'ਬਾਜ਼ਾਰ ਭਾਅ', weather: 'ਮੌਸਮ',
    crop_recommend: 'ਫਸਲ ਸਿਫ਼ਾਰਿਸ਼', disease_detect: 'ਰੋਗ ਦੀ ਪਛਾਣ', soil_report: 'ਮਿੱਟੀ ਰਿਪੋਰਟ',
    fertilizer_ai: 'ਖਾਦ AI', export_import: 'ਨਿਰਯਾਤ ਅਤੇ ਆਯਾਤ', marketplace: 'ਬਾਜ਼ਾਰ',
    transport: 'ਆਵਾਜਾਈ', cold_storage: 'ਠੰਡੀ ਸੰਭਾਲ', banking: 'ਬੈਂਕਿੰਗ ਅਤੇ ਯੋਜਨਾਵਾਂ',
    news: 'ਖਬਰਾਂ', crop_seasons: 'ਫਸਲ ਮੌਸਮ', digital_twin: 'ਡਿਜੀਟਲ ਟਵਿਨ',
    calendar: 'ਖੇਤੀ ਕੈਲੰਡਰ', pricing: 'ਦਰਾਂ', contact: 'ਸੰਪਰਕ',
    admin_panel: 'ਐਡਮਿਨ ਪੈਨਲ', login: 'ਲਾਗਇਨ', register: 'ਰਜਿਸਟਰ',
    logout: 'ਲਾਗਆਉਟ', profile: 'ਪ੍ਰੋਫਾਈਲ', start_smart: 'ਸਮਾਰਟ ਖੇਤੀ ਸ਼ੁਰੂ ਕਰੋ',
    voice_assistant: 'ਆਵਾਜ਼ ਸਹਾਇਕ', district: 'ਜ਼ਿਲ੍ਹਾ', select_district: 'ਜ਼ਿਲ੍ਹਾ ਚੁਣੋ',
    soil_type: 'ਮਿੱਟੀ ਦੀ ਕਿਸਮ', water_source: 'ਪਾਣੀ ਦਾ ਸਰੋਤ', season: 'ਮੌਸਮ',
    expected_profit: 'ਉਮੀਦ ਲਾਭ', risk_score: 'ਜੋਖਮ ਸਕੋਰ', recommend: 'ਸਿਫ਼ਾਰਿਸ਼ ਕਰੋ',
    dark_mode: 'ਡਾਰਕ ਮੋਡ', light_mode: 'ਲਾਈਟ ਮੋਡ', welcome: 'ਜੀ ਆਇਆਂ ਨੂੰ',
    save: 'ਬਦਲਾਅ ਸੁਰੱਖਿਅਤ ਕਰੋ', loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
  },
  ur: {
    title: 'AI سمارٹ ایگری',
    tagline: 'مصنوعی ذہانت کے ذریعے تمل ناڈو زراعت کا انقلاب',
    home: 'ہوم', about: 'ہمارے بارے میں', services: 'خدمات', dashboard: 'ڈیش بورڈ',
    ai_assistant: 'AI معاون', market_prices: 'منڈی بھاؤ', weather: 'موسم',
    crop_recommend: 'فصل سفارش', disease_detect: 'بیماری کی شناخت', soil_report: 'مٹی رپورٹ',
    fertilizer_ai: 'کھاد AI', export_import: 'برآمد اور درآمد', marketplace: 'بازار',
    transport: 'نقل و حمل', cold_storage: 'سرد ذخیرہ', banking: 'بینکاری اور اسکیمیں',
    news: 'خبریں', crop_seasons: 'فصل موسم', digital_twin: 'ڈیجیٹل ٹوئن',
    calendar: 'زراعت کیلنڈر', pricing: 'نرخ', contact: 'رابطہ',
    admin_panel: 'ایڈمن پینل', login: 'لاگ ان', register: 'رجسٹر',
    logout: 'لاگ آؤٹ', profile: 'پروفائل', start_smart: 'سمارٹ کاشتکاری شروع کریں',
    voice_assistant: 'آواز معاون', district: 'ضلع', select_district: 'ضلع منتخب کریں',
    soil_type: 'مٹی کی قسم', water_source: 'پانی کا ذریعہ', season: 'موسم',
    expected_profit: 'متوقع منافع', risk_score: 'خطرے کا اسکور', recommend: 'سفارش کریں',
    dark_mode: 'ڈارک موڈ', light_mode: 'لائٹ موڈ', welcome: 'خوش آمدید',
    save: 'تبدیلیاں محفوظ کریں', loading: 'لوڈ ہو رہا ہے...'
  },
  or: {
    title: 'AI ସ୍ମାର୍ଟ ଏଗ୍ରି',
    tagline: 'କୃତ୍ରିମ ବୁଦ୍ଧିମତ୍ତା ମାଧ୍ୟମରେ ତାମିଲନାଡୁ କୃଷିର ରୂପାନ୍ତର',
    home: 'ମୁଖ୍ୟ ପୃଷ୍ଠା', about: 'ଆମ ବିଷୟରେ', services: 'ସେବାଗୁଡ଼ିକ', dashboard: 'ଡ୍ୟାସବୋର୍ଡ',
    ai_assistant: 'AI ସହାୟକ', market_prices: 'ବଜାର ମୂଲ୍ୟ', weather: 'ପାଣିପାଗ',
    crop_recommend: 'ଫସଲ ସୁପାରିଶ', disease_detect: 'ରୋଗ ଚିହ୍ନଟ', soil_report: 'ମୃତ୍ତିକା ରିପୋର୍ଟ',
    fertilizer_ai: 'ସାର AI', export_import: 'ରପ୍ତାନି ଓ ଆମଦାନୀ', marketplace: 'ବଜାର',
    transport: 'ପରିବହନ', cold_storage: 'ଶୀତଳ ଭଣ୍ଡାର', banking: 'ବ୍ୟାଙ୍କିଙ୍ଗ ଓ ଯୋଜନା',
    news: 'ଖବର', crop_seasons: 'ଫସଲ ଋତୁ', digital_twin: 'ଡିଜିଟାଲ୍ ଟ୍ୱିନ୍',
    calendar: 'କୃଷି କ୍ୟାଲେଣ୍ଡର', pricing: 'ମୂଲ୍ୟ', contact: 'ଯୋଗାଯୋଗ',
    admin_panel: 'ଆଡମିନ୍ ପ୍ୟାନେଲ୍', login: 'ଲଗଇନ୍', register: 'ପଞ୍ଜୀକରଣ',
    logout: 'ଲଗଆଉଟ୍', profile: 'ପ୍ରୋଫାଇଲ୍', start_smart: 'ସ୍ମାର୍ଟ ଚାଷ ଆରମ୍ଭ କରନ୍ତୁ',
    voice_assistant: 'ଭଏସ୍ ସହାୟକ', district: 'ଜିଲ୍ଲା', select_district: 'ଜିଲ୍ଲା ଚୟନ କରନ୍ତୁ',
    soil_type: 'ମୃତ୍ତିକା ପ୍ରକାର', water_source: 'ଜଳ ଉତ୍ସ', season: 'ଋତୁ',
    expected_profit: 'ଆଶା କରାଯାଉଥିବା ଲାଭ', risk_score: 'ଜୋଖିମ୍ ସ୍କୋର', recommend: 'ସୁପାରିଶ କରନ୍ତୁ',
    dark_mode: 'ଡାର୍କ ମୋଡ୍', light_mode: 'ଲାଇଟ୍ ମୋଡ୍', welcome: 'ସ୍ୱାଗତ',
    save: 'ପରିବର୍ତ୍ତନ ସଂରକ୍ଷଣ କରନ୍ତୁ', loading: 'ଲୋଡ୍ ହେଉଛି...'
  },
  as: {
    title: 'AI স্মাৰ্ট এগ্ৰি',
    tagline: 'কৃত্ৰিম বুদ্ধিমত্তাৰ জৰিয়তে তামিলনাডু কৃষিৰ পৰিৱৰ্তন',
    home: 'হোম', about: 'আমাৰ বিষয়ে', services: 'সেৱাসমূহ', dashboard: 'ড্যাশবৰ্ড',
    ai_assistant: 'AI সহায়ক', market_prices: 'বজাৰ মূল্য', weather: 'বতৰ',
    crop_recommend: 'ফচল পৰামৰ্শ', disease_detect: 'ৰোগ চিনাক্তকৰণ', soil_report: 'মাটিৰ প্ৰতিবেদন',
    fertilizer_ai: 'সাৰ AI', export_import: 'ৰপ্তানি আৰু আমদানি', marketplace: 'বজাৰ',
    transport: 'পৰিবহন', cold_storage: 'শীতলীকৰণ ভঁৰাল', banking: 'বেংকিং আৰু আঁচনি',
    news: 'বাতৰি', crop_seasons: 'ফচল ঋতু', digital_twin: 'ডিজিটেল টুইন',
    calendar: 'কৃষি কেলেণ্ডাৰ', pricing: 'মূল্য', contact: 'যোগাযোগ',
    admin_panel: 'এডমিন পেনেল', login: 'লগইন', register: 'পঞ্জীয়ন',
    logout: 'লগআউট', profile: 'প্ৰফাইল', start_smart: 'স্মাৰ্ট খেতি আৰম্ভ কৰক',
    voice_assistant: 'ভইচ সহায়ক', district: 'জিলা', select_district: 'জিলা বাছনি কৰক',
    soil_type: 'মাটিৰ প্ৰকাৰ', water_source: 'পানীৰ উৎস', season: 'ঋতু',
    expected_profit: 'প্ৰত্যাশিত লাভ', risk_score: ' pil বিপদ সীমা', recommend: 'পৰামৰ্শ দিয়ক',
    dark_mode: 'ডাৰ্ক মোড', light_mode: 'লাইট মোড', welcome: 'স্বাগতম',
    save: 'পৰিৱৰ্তনসমূহ সংৰক্ষণ কৰক', loading: 'লোড হৈ আছে...'
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
  const [loading, setLoading] = useState(true);

  // Auto-detect browser language and map it to supported list
  useEffect(() => {
    if (!localStorage.getItem('language')) {
      const browserLang = navigator.language.split('-')[0];
      const supported = ['en', 'ta', 'hi', 'te', 'ml', 'kn', 'mr', 'bn', 'gu', 'pa', 'ur', 'or', 'as'];
      if (supported.includes(browserLang)) {
        setLanguage(browserLang);
        localStorage.setItem('language', browserLang);
      }
    }
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const loadProfile = async () => {
      if (token) {
        try {
          const res = await fetch('http://localhost:5000/api/auth/profile', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          const data = await res.json();
          if (data.success) {
            setUser(data.user);
            if (data.user.language) {
              setLanguage(data.user.language);
              localStorage.setItem('language', data.user.language);
            }
          } else {
            // invalid token
            logout();
          }
        } catch (e) {
          console.error(e);
        }
      }
      setLoading(false);
    };
    loadProfile();
  }, [token]);

  const login = (newToken, newUser) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(newUser);
    if (newUser.language) {
      setLanguage(newUser.language);
      localStorage.setItem('language', newUser.language);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    if (user) {
      // save language setting to backend profile asynchronously
      fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ language: lang })
      }).catch(err => console.error(err));
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const t = (key) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      language,
      darkMode,
      loading,
      login,
      logout,
      changeLanguage,
      toggleDarkMode,
      t
    }}>
      {children}
    </AuthContext.Provider>
  );
};
