import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Award, ExternalLink, Search, Filter, CheckCircle, IndianRupee, Leaf, Droplets, Tractor, Fish, Milk, FlowerIcon } from 'lucide-react';

const allSchemes = [
  // Central Government Schemes
  {
    id: 1, category: 'central', icon: '💰', color: '#10b981',
    name_en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    name_ta: 'பிரதான் மந்திரி கிசான் சம்மான் நிதி (PM-KISAN)',
    name_hi: 'प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)',
    benefit_en: '₹6,000/year direct bank transfer in 3 installments of ₹2,000',
    benefit_ta: 'ஆண்டுக்கு ₹6,000 நேரடி வங்கிக் கணக்கில் 3 தவணைகளாக',
    benefit_hi: 'वार्षिक ₹6,000 सीधे बैंक खाते में 3 किस्तों में',
    eligibility_en: 'All landholding farmer families across India',
    eligibility_ta: 'இந்தியா முழுவதும் உள்ள அனைத்து விவசாயி குடும்பங்கள்',
    eligibility_hi: 'भारत में सभी भूमि धारक किसान परिवार',
    subsidy: '100%', url: 'https://pmkisan.gov.in', tag: 'Income Support'
  },
  {
    id: 2, category: 'central', icon: '🛡️', color: '#3b82f6',
    name_en: 'PM Fasal Bima Yojana (PMFBY)',
    name_ta: 'பிரதான் மந்திரி பசல் பீமா யோஜனா (PMFBY)',
    name_hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    benefit_en: 'Crop insurance coverage for losses due to natural calamities, pests & diseases',
    benefit_ta: 'இயற்கை சேதம், கடுங்காலநிலை மற்றும் நோய்களால் பயிர் இழப்பிற்கு காப்பீடு',
    benefit_hi: 'प्राकृतिक आपदाओं, कीट व रोगों से फसल हानि पर बीमा कवरेज',
    eligibility_en: 'All farmers growing notified crops in notified areas',
    eligibility_ta: 'அறிவிக்கப்பட்ட பகுதிகளில் அறிவிக்கப்பட்ட பயிர்களை சாகுபடி செய்யும் விவசாயிகள்',
    eligibility_hi: 'अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले किसान',
    subsidy: 'Up to 90%', url: 'https://pmfby.gov.in', tag: 'Insurance'
  },
  {
    id: 3, category: 'central', icon: '💳', color: '#f59e0b',
    name_en: 'Kisan Credit Card (KCC)',
    name_ta: 'கிசான் கிரெடிட் கார்டு (KCC)',
    name_hi: 'किसान क्रेडिट कार्ड (KCC)',
    benefit_en: 'Short-term credit up to ₹3 lakh at 7% interest with 3% subvention',
    benefit_ta: '₹3 லட்சம் வரை 7% வட்டியில் குறுகிய கால கடன் (3% மானியத்துடன்)',
    benefit_hi: '7% ब्याज पर ₹3 लाख तक की अल्पकालिक ऋण (3% छूट के साथ)',
    eligibility_en: 'Farmers, sharecroppers, tenant farmers, SHGs',
    eligibility_ta: 'விவசாயிகள், குத்தகை விவசாயிகள், சுய உதவி குழுக்கள்',
    eligibility_hi: 'किसान, बटाईदार, काश्तकार, एसएचजी',
    subsidy: '3% Interest Subvention', url: 'https://www.nabard.org/auth/writereaddata/tender/1507180417KCC_circular_2004.pdf', tag: 'Loan'
  },
  {
    id: 4, category: 'central', icon: '🧪', color: '#8b5cf6',
    name_en: 'Soil Health Card (SHC)',
    name_ta: 'மண் ஆரோக்கிய அட்டை (SHC)',
    name_hi: 'मृदा स्वास्थ्य कार्ड (SHC)',
    benefit_en: 'Free soil testing & nutrient-specific fertilizer recommendations every 2 years',
    benefit_ta: 'இலவச மண் பரிசோதனை மற்றும் ஊட்டச்சத்து சிறப்பு உர பரிந்துரை (2 ஆண்டுக்கு ஒருமுறை)',
    benefit_hi: 'हर 2 साल में मुफ्त मृदा परीक्षण और पोषक-विशिष्ट उर्वरक सिफारिश',
    eligibility_en: 'All farmers across India',
    eligibility_ta: 'இந்தியா முழுவதும் உள்ள அனைத்து விவசாயிகளும்',
    eligibility_hi: 'भारत के सभी किसान',
    subsidy: 'Free', url: 'https://soilhealth.dac.gov.in', tag: 'Free Service'
  },
  {
    id: 5, category: 'central', icon: '💧', color: '#06b6d4',
    name_en: 'PM Krishi Sinchai Yojana (PMKSY)',
    name_ta: 'PM கிருஷி சிஞ்சாய் யோஜனா (PMKSY)',
    name_hi: 'प्रधानमंत्री कृषि सिंचाई योजना (PMKSY)',
    benefit_en: 'Subsidy on micro-irrigation, watershed development, and water efficiency',
    benefit_ta: 'நுண்ணீர் பாசனம், நீர்நிலை மேம்பாடு மற்றும் நீர் திறன் மேம்பாட்டிற்கு மானியம்',
    benefit_hi: 'सूक्ष्म सिंचाई, जलग्रहण विकास और जल दक्षता पर सब्सिडी',
    eligibility_en: 'Farmers with agricultural land in India',
    eligibility_ta: 'இந்தியாவில் விவசாய நிலம் உள்ள விவசாயிகள்',
    eligibility_hi: 'भारत में कृषि भूमि वाले किसान',
    subsidy: 'Up to 55%', url: 'https://pmksy.gov.in', tag: 'Irrigation'
  },
  {
    id: 6, category: 'central', icon: '🌐', color: '#ec4899',
    name_en: 'e-NAM (National Agriculture Market)',
    name_ta: 'e-NAM (தேசிய வேளாண் சந்தை)',
    name_hi: 'ई-नाम (राष्ट्रीय कृषि बाजार)',
    benefit_en: 'Online trading platform for agricultural commodities across APMCs',
    benefit_ta: 'APMC சந்தைகளில் வேளாண் பொருட்களுக்கான ஆன்லைன் வர்த்தக தளம்',
    benefit_hi: 'APMC बाजारों में कृषि जिंसों के लिए ऑनलाइन ट्रेडिंग प्लेटफॉर्म',
    eligibility_en: 'All farmers and traders registered with APMC',
    eligibility_ta: 'APMC-யில் பதிவு செய்த அனைத்து விவசாயிகள் மற்றும் வணிகர்கள்',
    eligibility_hi: 'APMC में पंजीकृत सभी किसान और व्यापारी',
    subsidy: 'Free Registration', url: 'https://enam.gov.in', tag: 'Market'
  },
  {
    id: 7, category: 'central', icon: '🥦', color: '#22c55e',
    name_en: 'National Horticulture Mission (NHM)',
    name_ta: 'தேசிய தோட்டக்கலை இயக்கம் (NHM)',
    name_hi: 'राष्ट्रीय बागवानी मिशन (NHM)',
    benefit_en: 'Subsidy for fruit, vegetable, flower cultivation and post-harvest infrastructure',
    benefit_ta: 'பழம், காய்கறி, பூ சாகுபடி மற்றும் அறுவடைக்கு பின் உள்கட்டமைப்பிற்கு மானியம்',
    benefit_hi: 'फल, सब्जी, फूल की खेती और कटाई के बाद के बुनियादी ढांचे पर सब्सिडी',
    eligibility_en: 'Farmers in horticulture sector',
    eligibility_ta: 'தோட்டக்கலை துறையில் உள்ள விவசாயிகள்',
    eligibility_hi: 'बागवानी क्षेत्र के किसान',
    subsidy: 'Up to 50%', url: 'https://nhm.nic.in', tag: 'Horticulture'
  },
  {
    id: 8, category: 'central', icon: '🌾', color: '#d97706',
    name_en: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    name_ta: 'பரம்பரைக் கிருஷி விகாஸ் யோஜனா (PKVY)',
    name_hi: 'परम्परागत कृषि विकास योजना (PKVY)',
    benefit_en: '₹50,000/hectare assistance for organic farming conversion over 3 years',
    benefit_ta: '3 ஆண்டுகளில் ஹெக்டேருக்கு ₹50,000 இயற்கை விவசாய மாற்றத்திற்கு உதவி',
    benefit_hi: '3 साल में प्रति हेक्टेयर ₹50,000 जैविक खेती रूपांतरण के लिए सहायता',
    eligibility_en: 'Farmers willing to adopt organic farming in clusters',
    eligibility_ta: 'கூட்டு சாகுபடியில் இயற்கை விவசாயம் மேற்கொள்ள விரும்பும் விவசாயிகள்',
    eligibility_hi: 'जैविक खेती अपनाने के इच्छुक किसान',
    subsidy: 'Up to ₹50,000/ha', url: 'https://www.pgsindia-ncof.gov.in', tag: 'Organic'
  },
  {
    id: 9, category: 'central', icon: '🚜', color: '#64748b',
    name_en: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    name_ta: 'வேளாண் இயந்திரமயமாக்கல் துணைத் திட்டம் (SMAM)',
    name_hi: 'कृषि मशीनीकरण उप-मिशन (SMAM)',
    benefit_en: 'Subsidy on purchase of tractors, implements, and farm machinery',
    benefit_ta: 'டிராக்டர், கருவிகள் மற்றும் பண்ணை இயந்திரங்கள் வாங்குவதற்கு மானியம்',
    benefit_hi: 'ट्रैक्टर, उपकरण और कृषि मशीनरी की खरीद पर सब्सिडी',
    eligibility_en: 'Individual farmers, FPOs, Custom Hiring Centers',
    eligibility_ta: 'தனிப்பட்ட விவசாயிகள், FPOகள், வாடகை மையங்கள்',
    eligibility_hi: 'व्यक्तिगत किसान, FPO, कस्टम हायरिंग सेंटर',
    subsidy: 'Up to 50%', url: 'https://agrimachinery.nic.in', tag: 'Machinery'
  },
  // Tamil Nadu State Schemes
  {
    id: 10, category: 'tn', icon: '💧', color: '#0ea5e9',
    name_en: 'TN Micro Irrigation Subsidy Scheme',
    name_ta: 'தமிழக நுண்ணீர் பாசன மானியத் திட்டம்',
    name_hi: 'तमिलनाडु सूक्ष्म सिंचाई सब्सिडी योजना',
    benefit_en: '100% subsidy on drip/sprinkler irrigation for small & marginal farmers',
    benefit_ta: 'சிறு மற்றும் குறு விவசாயிகளுக்கு சொட்டுநீர்/தெளிப்பு பாசனத்தில் 100% மானியம்',
    benefit_hi: 'छोटे और सीमांत किसानों के लिए ड्रिप/स्प्रिंकलर सिंचाई पर 100% सब्सिडी',
    eligibility_en: 'Small (< 2.5 acres) and marginal farmers (< 5 acres) in Tamil Nadu',
    eligibility_ta: 'தமிழகத்தில் குறு (2.5 ஏக்கருக்கும் குறைவு) மற்றும் சிறு (5 ஏக்கருக்கும் குறைவு) விவசாயிகள்',
    eligibility_hi: 'तमिलनाडु में छोटे (2.5 एकड़ से कम) और सीमांत किसान (5 एकड़ से कम)',
    subsidy: '100%', url: 'http://www.tnhorticulture.tn.gov.in', tag: 'Irrigation'
  },
  {
    id: 11, category: 'tn', icon: '🌿', color: '#16a34a',
    name_en: 'TN Organic Farming Promotion Scheme',
    name_ta: 'தமிழக இயற்கை விவசாய ஊக்குவிப்பு திட்டம்',
    name_hi: 'तमिलनाडु जैविक खेती प्रोत्साहन योजना',
    benefit_en: '50% subsidy on vermicompost units, bio-fertilizers, and organic certification',
    benefit_ta: 'மண்புழு உரம் தயாரிப்பு, உயிர் உரங்கள் மற்றும் இயற்கை சான்றுக்கு 50% மானியம்',
    benefit_hi: 'वर्मीकम्पोस्ट, जैव-उर्वरक और जैविक प्रमाणीकरण पर 50% सब्सिडी',
    eligibility_en: 'Farmers interested in organic farming conversion in Tamil Nadu',
    eligibility_ta: 'தமிழகத்தில் இயற்கை விவசாயத்திற்கு மாற விரும்பும் விவசாயிகள்',
    eligibility_hi: 'जैविक खेती अपनाने के इच्छुक तमिलनाडु के किसान',
    subsidy: '50%', url: 'https://www.tn.gov.in/agriculture', tag: 'Organic'
  },
  {
    id: 12, category: 'tn', icon: '🌾', color: '#ca8a04',
    name_en: 'TN Unified Crop Insurance Scheme',
    name_ta: 'தமிழக ஒருங்கிணைந்த பயிர் காப்பீட்டு திட்டம்',
    name_hi: 'तमिलनाडु एकीकृत फसल बीमा योजना',
    benefit_en: 'Financial support for crop loss from natural calamities; premium as low as 1.5%',
    benefit_ta: 'இயற்கை சேதங்களால் பயிர் இழப்பிற்கு நிதி உதவி; 1.5% கடைசி கட்டணம்',
    benefit_hi: 'प्राकृतिक आपदाओं से फसल हानि के लिए वित्तीय सहायता; 1.5% जितना कम प्रीमियम',
    eligibility_en: 'Farmers in notified districts growing Paddy, Groundnut, Sugarcane, Cotton',
    eligibility_ta: 'அறிவிக்கப்பட்ட மாவட்டங்களில் நெல், நிலக்கடலை, கரும்பு, பருத்தி சாகுபடி விவசாயிகள்',
    eligibility_hi: 'अधिसूचित जिलों में धान, मूंगफली, गन्ना, कपास उगाने वाले किसान',
    subsidy: 'Premium @ 1.5-2%', url: 'https://www.agri.tn.gov.in', tag: 'Insurance'
  },
  {
    id: 13, category: 'tn', icon: '🐄', color: '#92400e',
    name_en: 'TN Livestock and Dairy Subsidy Scheme',
    name_ta: 'தமிழக கால்நடை மற்றும் பால் மானியத் திட்டம்',
    name_hi: 'तमिलनाडु पशुधन और डेयरी सब्सिडी योजना',
    benefit_en: 'Subsidy on purchase of milch animals, poultry, and dairy equipment',
    benefit_ta: 'பால் கொடுக்கும் விலங்குகள், கோழி மற்றும் பால் பண்ணை உபகரணங்கள் வாங்குவதற்கு மானியம்',
    benefit_hi: 'दुधारू पशु, मुर्गी पालन और डेयरी उपकरण खरीदने पर सब्सिडी',
    eligibility_en: 'Small farmers and landless agricultural laborers in Tamil Nadu',
    eligibility_ta: 'தமிழகத்தில் சிறு விவசாயிகள் மற்றும் நிலமற்ற வேளாண் தொழிலாளர்கள்',
    eligibility_hi: 'तमिलनाडु में छोटे किसान और भूमिहीन कृषि मजदूर',
    subsidy: 'Up to 50%', url: 'https://www.ahd.tn.gov.in', tag: 'Dairy'
  },
  {
    id: 14, category: 'tn', icon: '🐟', color: '#0284c7',
    name_en: 'TN Fisheries Subsidy Scheme',
    name_ta: 'தமிழக மீனவர் மானியத் திட்டம்',
    name_hi: 'तमिलनाडु मत्स्यपालन सब्सिडी योजना',
    benefit_en: 'Subsidies on boats, engines, nets, fish farming equipment and diesel rebate',
    benefit_ta: 'படகுகள், இயந்திரங்கள், வலைகள், மீன் பண்ணை உபகரணங்கள் மற்றும் டீசல் மறுதலிப்பு',
    benefit_hi: 'नाव, इंजन, जाल, मत्स्य पालन उपकरण और डीजल छूट पर सब्सिडी',
    eligibility_en: 'Fishermen and fish farmers in Tamil Nadu',
    eligibility_ta: 'தமிழகத்தில் மீனவர்கள் மற்றும் மீன் பண்ணை விவசாயிகள்',
    eligibility_hi: 'तमिलनाडु के मछुआरे और मछली पालक',
    subsidy: 'Up to 75%', url: 'https://www.fisheries.tn.gov.in', tag: 'Fisheries'
  },
  {
    id: 15, category: 'tn', icon: '🌱', color: '#15803d',
    name_en: 'TN Agri Equipment Subsidy Scheme (TNAU)',
    name_ta: 'தமிழக வேளாண் கருவிகள் மானியத் திட்டம் (TNAU)',
    name_hi: 'तमिलनाडु कृषि उपकरण सब्सिडी योजना (TNAU)',
    benefit_en: 'Subsidy on power tillers, seed drills, power sprayers, and harvesting machines',
    benefit_ta: 'பவர் டில்லர்கள், விதை தொட்டிகள், பவர் ஸ்ப்ரேயர்கள் மற்றும் அறுவடை இயந்திரங்களுக்கு மானியம்',
    benefit_hi: 'पावर टिलर, सीड ड्रिल, पावर स्प्रेयर और हार्वेस्टिंग मशीन पर सब्सिडी',
    eligibility_en: 'Small and marginal farmers in Tamil Nadu (up to 5 acres)',
    eligibility_ta: 'தமிழகத்தில் சிறு மற்றும் குறு விவசாயிகள் (5 ஏக்கர் வரை)',
    eligibility_hi: 'तमिलनाडु में छोटे और सीमांत किसान (5 एकड़ तक)',
    subsidy: '40-55%', url: 'https://agri.tn.gov.in', tag: 'Equipment'
  },
  {
    id: 16, category: 'central', icon: '🌿', color: '#65a30d',
    name_en: 'Fertilizer Subsidy Scheme (DAP/Urea/MOP)',
    name_ta: 'உர மானியத் திட்டம் (DAP/யூரியா/MOP)',
    name_hi: 'उर्वरक सब्सिडी योजना (DAP/यूरिया/MOP)',
    benefit_en: 'Government subsidized fertilizers: Urea @ ₹242/bag, DAP @ ₹1,350/bag (MRP)',
    benefit_ta: 'அரசு மானிய உரங்கள்: யூரியா ₹242/பை, DAP ₹1,350/பை (MRP)',
    benefit_hi: 'सरकारी सब्सिडी वाले उर्वरक: यूरिया ₹242/बैग, DAP ₹1,350/बैग (MRP)',
    eligibility_en: 'All farmers purchasing fertilizers from authorized dealers',
    eligibility_ta: 'அங்கீகரிக்கப்பட்ட விற்பனையாளர்களிடம் உரம் வாங்கும் அனைத்து விவசாயிகளும்',
    eligibility_hi: 'अधिकृत डीलरों से उर्वरक खरीदने वाले सभी किसान',
    subsidy: 'Built-in MRP', url: 'https://www.iffco.in', tag: 'Fertilizer'
  },
  {
    id: 17, category: 'central', icon: '🏦', color: '#7c3aed',
    name_en: 'Agriculture Infrastructure Fund (AIF)',
    name_ta: 'வேளாண் உள்கட்டமைப்பு நிதி (AIF)',
    name_hi: 'कृषि अवसंरचना निधि (AIF)',
    benefit_en: 'Loans up to ₹2 crore at 3% interest subvention for post-harvest infra',
    benefit_ta: 'அறுவடைக்கு பின் உள்கட்டமைப்பிற்கு ₹2 கோடி வரை 3% மானிய வட்டியில் கடன்',
    benefit_hi: 'कटाई के बाद के बुनियादी ढांचे के लिए 3% ब्याज सहायता के साथ ₹2 करोड़ तक ऋण',
    eligibility_en: 'FPOs, SHGs, cooperatives, startup agri-entrepreneurs',
    eligibility_ta: 'FPOகள், SHGகள், கூட்டுறவு சங்கங்கள், தொடக்க வேளாண் தொழில்முனைவர்கள்',
    eligibility_hi: 'FPO, SHG, सहकारी, स्टार्टअप कृषि उद्यमी',
    subsidy: '3% Interest', url: 'https://agriinfra.dac.gov.in', tag: 'Loan'
  }
];

const categories = [
  { id: 'all', label_en: 'All Schemes', label_ta: 'அனைத்து திட்டங்கள்', label_hi: 'सभी योजनाएं' },
  { id: 'central', label_en: 'Central Government', label_ta: 'மத்திய அரசு', label_hi: 'केंद्र सरकार' },
  { id: 'tn', label_en: 'Tamil Nadu State', label_ta: 'தமிழ்நாடு அரசு', label_hi: 'तमिलनाडु राज्य' }
];

const tags = ['All', 'Income Support', 'Insurance', 'Loan', 'Irrigation', 'Organic', 'Equipment', 'Horticulture', 'Dairy', 'Fisheries', 'Fertilizer', 'Market', 'Machinery', 'Free Service'];

const Schemes = () => {
  const { language } = useAuth();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTag, setActiveTag] = useState('All');

  const t = (scheme, field) => {
    if (language === 'ta' && scheme[`${field}_ta`]) return scheme[`${field}_ta`];
    if (language === 'hi' && scheme[`${field}_hi`]) return scheme[`${field}_hi`];
    return scheme[`${field}_en`];
  };

  const filtered = allSchemes.filter(s => {
    const matchCat = activeCategory === 'all' || s.category === activeCategory;
    const matchTag = activeTag === 'All' || s.tag === activeTag;
    const q = search.toLowerCase();
    const matchSearch = !q || t(s, 'name').toLowerCase().includes(q) || t(s, 'benefit').toLowerCase().includes(q);
    return matchCat && matchTag && matchSearch;
  });

  const heading = language === 'ta' ? 'அரசு திட்டங்கள்' : language === 'hi' ? 'सरकारी योजनाएं' : 'Government Schemes';
  const subheading = language === 'ta' ? 'மத்திய மற்றும் தமிழக அரசு வழங்கும் விவசாயி நலத் திட்டங்கள்' : language === 'hi' ? 'केंद्र और तमिलनाडु सरकार की किसान कल्याण योजनाएं' : 'Central & Tamil Nadu government welfare schemes for farmers';
  const searchPh = language === 'ta' ? 'திட்டம் தேடுங்கள்...' : language === 'hi' ? 'योजना खोजें...' : 'Search schemes...';
  const eligLbl = language === 'ta' ? 'தகுதி:' : language === 'hi' ? 'पात्रता:' : 'Eligibility:';
  const benefitLbl = language === 'ta' ? 'சலுகை:' : language === 'hi' ? 'लाभ:' : 'Benefit:';
  const applyLbl = language === 'ta' ? 'விண்ணப்பிக்க →' : language === 'hi' ? 'आवेदन करें →' : 'Apply Now →';

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-2">
        <Award size={36} className="text-success" />
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{heading}</h2>
          <p className="text-secondary small mb-0">{subheading}</p>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="row g-3 mb-4">
        {[
          { num: '17+', label: language === 'ta' ? 'திட்டங்கள்' : language === 'hi' ? 'योजनाएं' : 'Schemes', color: '#10b981' },
          { num: '100%', label: language === 'ta' ? 'சிலவற்றில் மானியம்' : language === 'hi' ? 'कुछ पर सब्सिडी' : 'Subsidy on Some', color: '#3b82f6' },
          { num: '₹6,000', label: language === 'ta' ? 'PM-KISAN வருட உதவி' : language === 'hi' ? 'PM-KISAN वार्षिक' : 'PM-KISAN Annual', color: '#f59e0b' },
          { num: '₹3L', label: language === 'ta' ? 'KCC கடன் வரம்பு' : language === 'hi' ? 'KCC ऋण सीमा' : 'KCC Credit Limit', color: '#8b5cf6' }
        ].map((stat, i) => (
          <div key={i} className="col-6 col-md-3">
            <div className="glass-panel p-3 text-center glass-panel-hover">
              <div className="fw-bold fs-4" style={{ color: stat.color }}>{stat.num}</div>
              <div className="text-secondary small">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="glass-panel p-3 mb-4">
        <div className="d-flex flex-wrap gap-3 align-items-center">
          {/* Search */}
          <div className="position-relative flex-grow-1" style={{ minWidth: '200px' }}>
            <Search size={16} className="position-absolute text-secondary" style={{ top: '50%', left: '12px', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-control glass-input shadow-none ps-5"
              placeholder={searchPh}
            />
          </div>
          {/* Category */}
          <div className="d-flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`btn btn-sm ${activeCategory === c.id ? 'btn-success' : 'btn-outline-success'} rounded-pill`}
              >
                {language === 'ta' ? c.label_ta : language === 'hi' ? c.label_hi : c.label_en}
              </button>
            ))}
          </div>
        </div>
        {/* Tags */}
        <div className="d-flex flex-wrap gap-2 mt-3">
          <Filter size={14} className="text-secondary mt-1" />
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`btn btn-sm py-1 ${activeTag === tag ? 'btn-success' : 'btn-outline-secondary'} rounded-pill`}
              style={{ fontSize: '12px' }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Scheme Count */}
      <div className="mb-3 text-secondary small">
        {language === 'ta' ? `${filtered.length} திட்டங்கள் கிடைக்கின்றன` : language === 'hi' ? `${filtered.length} योजनाएं उपलब्ध` : `${filtered.length} schemes found`}
      </div>

      {/* Cards Grid */}
      <div className="row g-4">
        {filtered.map(scheme => (
          <div key={scheme.id} className="col-md-6 col-xl-4">
            <div className="glass-panel p-4 h-100 d-flex flex-column glass-panel-hover" style={{ borderLeft: `3px solid ${scheme.color}` }}>
              {/* Header */}
              <div className="d-flex align-items-start gap-3 mb-3">
                <div className="fs-2">{scheme.icon}</div>
                <div className="flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                    <span className="badge rounded-pill px-2 py-1" style={{ background: `${scheme.color}20`, color: scheme.color, fontSize: '10px', fontWeight: 700 }}>
                      {scheme.tag}
                    </span>
                    <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-2 py-1" style={{ fontSize: '10px' }}>
                      {scheme.category === 'central' ? (language === 'ta' ? 'மத்திய' : language === 'hi' ? 'केंद्र' : 'Central') : (language === 'ta' ? 'தமிழக' : language === 'hi' ? 'TN राज्य' : 'TN State')}
                    </span>
                  </div>
                  <h6 className="fw-bold mb-0" style={{ color: 'var(--text-primary)', fontSize: '14px' }}>{t(scheme, 'name')}</h6>
                </div>
              </div>

              {/* Benefit */}
              <div className="mb-3 p-2 rounded-3" style={{ background: `${scheme.color}10` }}>
                <div className="text-success fw-semibold mb-1" style={{ fontSize: '11px' }}>{benefitLbl}</div>
                <div className="text-secondary" style={{ fontSize: '13px' }}>{t(scheme, 'benefit')}</div>
              </div>

              {/* Eligibility */}
              <div className="mb-3">
                <div className="text-secondary fw-semibold mb-1" style={{ fontSize: '11px' }}>{eligLbl}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{t(scheme, 'eligibility')}</div>
              </div>

              {/* Footer */}
              <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top border-secondary border-opacity-10">
                <div className="d-flex align-items-center gap-1">
                  <CheckCircle size={14} className="text-success" />
                  <span className="text-success fw-bold" style={{ fontSize: '13px' }}>{scheme.subsidy}</span>
                </div>
                <a href={scheme.url} target="_blank" rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-success d-flex align-items-center gap-1 rounded-pill px-3"
                  style={{ fontSize: '12px' }}>
                  {applyLbl}
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-12 text-center py-5">
            <div className="text-secondary">
              {language === 'ta' ? 'திட்டங்கள் எதுவும் கிடைக்கவில்லை.' : language === 'hi' ? 'कोई योजना नहीं मिली।' : 'No schemes found matching your filter.'}
            </div>
          </div>
        )}
      </div>

      {/* Help CTA */}
      <div className="glass-panel p-4 mt-5 text-center border-success border-opacity-25">
        <h5 className="fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          {language === 'ta' ? 'திட்டத்தில் சேர உதவி வேண்டுமா?' : language === 'hi' ? 'योजना के लिए मदद चाहिए?' : 'Need help applying for a scheme?'}
        </h5>
        <p className="text-secondary mb-3 small">
          {language === 'ta' ? 'உங்கள் AI உதவியாளரிடம் கேளுங்கள் அல்லது உங்கள் நேரடி விவசாய அலுவலகத்திடம் தொடர்பு கொள்ளுங்கள்.' : language === 'hi' ? 'अपने AI सहायक से पूछें या अपने नजदीकी कृषि कार्यालय से संपर्क करें।' : 'Ask your AI Assistant or visit your nearest Agriculture Extension Office.'}
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <a href="/ai-assistant" className="btn btn-glass px-4">
            🤖 {language === 'ta' ? 'AI உதவியாளர்' : language === 'hi' ? 'AI सहायक' : 'Ask AI Assistant'}
          </a>
          <a href="/banking" className="btn btn-outline-success px-4">
            🏦 {language === 'ta' ? 'வங்கி & கடன்' : language === 'hi' ? 'बैंकिंग & ऋण' : 'Banking & Loans'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Schemes;
