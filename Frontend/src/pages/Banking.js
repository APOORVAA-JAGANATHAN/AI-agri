import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Landmark, Calculator, CreditCard, ShieldCheck, BadgePercent,
  Phone, ExternalLink, ChevronDown, ChevronUp, IndianRupee, Banknote
} from 'lucide-react';
import predictionService from '../services/predictionService';

// ── Static data for loan products ──────────────────────────────────────────
const loanProducts = [
  {
    id: 1, bank: 'SBI', icon: '🏦', color: '#1e88e5',
    name_en: 'SBI Kisan Credit Card (KCC)', name_ta: 'SBI கிசான் கிரெடிட் கார்டு', name_hi: 'SBI किसान क्रेडिट कार्ड',
    rate: 7, max: 300000, tenure: 5,
    desc_en: 'Revolving credit for crop production, post-harvest, allied activities. No collateral up to ₹1.6L.',
    desc_ta: 'பயிர் உற்பத்தி, அறுவடைக்கு பின் மற்றும் துணை நடவடிக்கைகளுக்கு கடன். ₹1.6 லட்சம் வரை உத்தரவாதம் தேவையில்லை.',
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
  },
  {
    id: 5, bank: 'PM AIF', icon: '🏗️', color: '#00838f',
    name_en: 'Agriculture Infrastructure Fund (AIF)', name_ta: 'வேளாண் உள்கட்டமைப்பு நிதி (AIF)', name_hi: 'कृषि अवसंरचना निधि (AIF)',
    rate: 6, max: 20000000, tenure: 7,
    desc_en: '₹2 crore loans at 3% interest subvention for cold storage, warehouses, pack-houses, grading.',
    desc_ta: 'குளிர் சேமிப்பு, கிடங்கு, பேக்-ஹவுஸ், வகைப்படுத்தல் தொழில்நுட்பத்திற்கு 3% மானிய வட்டியில் ₹2 கோடி கடன்.',
    desc_hi: 'शीत भंडारण, गोदाम, पैक-हाउस के लिए 3% ब्याज सहायता के साथ ₹2 करोड़ ऋण।',
    eligibility_en: 'FPOs, SHGs, cooperatives, agri-entrepreneurs', phone: '1800 180 1551', url: 'https://agriinfra.dac.gov.in'
  }
];

const insurancePlans = [
  { id: 1, provider: 'PMFBY / LIC', name_en: 'PM Fasal Bima Yojana', name_ta: 'PM பசல் பீமா யோஜனா', name_hi: 'PM फसल बीमा योजना', premium: '1.5–2%', coverage_en: 'All crop losses — natural calamities, pests, diseases', coverage_ta: 'அனைத்து பயிர் இழப்பு — இயற்கை சேதம், கீட நோய்', coverage_hi: 'सभी फसल हानि — प्राकृतिक आपदा, कीट, रोग', color: '#1565c0', url: 'https://pmfby.gov.in' },
  { id: 2, provider: 'AIC / TN Govt', name_en: 'TN Unified Crop Insurance', name_ta: 'TN ஒருங்கிணைந்த பயிர் காப்பீடு', name_hi: 'TN एकीकृत फसल बीमा', premium: '2%', coverage_en: 'Paddy, groundnut, sugarcane, cotton in notified districts', coverage_ta: 'நெல், நிலக்கடலை, கரும்பு, பருத்தி', coverage_hi: 'धान, मूंगफली, गन्ना, कपास', color: '#2e7d32', url: 'https://agri.tn.gov.in' },
  { id: 3, provider: 'WBCIS', name_en: 'Weather Based Crop Insurance', name_ta: 'வானிலை அடிப்படை பயிர் காப்பீடு', name_hi: 'मौसम आधारित फसल बीमा', premium: '2–5%', coverage_en: 'Losses due to rainfall deficit/excess, temperature extremes', coverage_ta: 'மழை பற்றாக்குறை, வெப்பநிலை மாற்றம் காரணமாக இழப்பு', coverage_hi: 'वर्षा कमी/अधिकता, तापमान के कारण नुकसान', color: '#e65100', url: 'https://pmfby.gov.in' }
];

const digitalPaymentTips = [
  { icon: '📱', en: 'Use BHIM UPI for instant farm payments & market transactions', ta: 'பண்ணை கொடுப்பனவுகளுக்கு BHIM UPI பயன்படுத்துங்கள்', hi: 'खेत भुगतान के लिए BHIM UPI उपयोग करें' },
  { icon: '🏧', en: 'PM Jan Dhan accounts offer zero-balance banking with free RuPay debit card', ta: 'PM ஜன்-தன் கணக்கில் இலவச RuPay அட்டை கிடைக்கும்', hi: 'PM जन धन खाते में मुफ्त RuPay डेबिट कार्ड मिलता है' },
  { icon: '💳', en: 'KCC RuPay card accepted at all ATMs, Kisan Sewa Kendras, POS terminals', ta: 'KCC RuPay அட்டை ATM, கிசான் சேவா கேந்திர, POS-ல் ஏற்கப்படும்', hi: 'KCC RuPay कार्ड ATM, किसान सेवा केंद्र और POS पर स्वीकार होता है' },
  { icon: '🔐', en: 'Link your Aadhaar to your bank account for direct subsidy transfer (DBT)', ta: 'நேரடி மானிய மாற்றத்திற்கு (DBT) ஆதார் வங்கி கணக்குடன் இணைக்கவும்', hi: 'सीधी सब्सिडी (DBT) के लिए आधार को बैंक खाते से लिंक करें' }
];

const Banking = () => {
  const { t, language } = useAuth();
  const [principal, setPrincipal] = useState('100000');
  const [rate, setRate] = useState('7');
  const [years, setYears] = useState('5');
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [expandedLoan, setExpandedLoan] = useState(null);

  const calculateEmi = (e) => {
    if (e) e.preventDefault();
    const p = Number(principal);
    const r = Number(rate) / 12 / 100;
    const n = Number(years) * 12;
    if (r === 0) { setEmi(Math.round(p / n)); setTotalInterest(0); return; }
    const emiVal = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const rounded = Math.round(emiVal);
    setEmi(rounded);
    setTotalInterest(Math.round(rounded * n - p));
  };

  const lbl = (en, ta, hi) => language === 'ta' ? ta : language === 'hi' ? hi : en;

  const heading = lbl('Agricultural Banking & Financial Services', 'வேளாண் வங்கி & நிதி சேவைகள்', 'कृषि बैंकिंग और वित्तीय सेवाएं');
  const sub = lbl('Loans, Insurance, KCC & Digital Payments for Tamil Nadu Farmers', 'தமிழக விவசாயிகளுக்கு கடன், காப்பீடு, KCC & டிஜிட்டல் கொடுப்பனவு', 'किसानों के लिए ऋण, बीमा, KCC और डिजिटल भुगतान');

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-2">
        <Landmark size={36} className="text-success" />
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{heading}</h2>
          <p className="text-secondary small mb-0">{sub}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        {[
          { num: '4%', label: lbl('TN Co-op Rate', 'TN கூட்டுறவு வட்டி', 'TN सहकारी दर'), color: '#10b981' },
          { num: '₹3L', label: lbl('KCC Credit Limit', 'KCC வரம்பு', 'KCC सीमा'), color: '#3b82f6' },
          { num: '1.5%', label: lbl('PMFBY Premium', 'PMFBY கட்டணம்', 'PMFBY प्रीमियम'), color: '#f59e0b' },
          { num: '7%', label: lbl('Kisan Loan Rate', 'கிசான் கடன் வட்டி', 'किसान ऋण दर'), color: '#8b5cf6' }
        ].map((s, i) => (
          <div key={i} className="col-6 col-md-3">
            <div className="glass-panel p-3 text-center glass-panel-hover">
              <div className="fw-bold fs-4" style={{ color: s.color }}>{s.num}</div>
              <div className="text-secondary small">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Left Column */}
        <div className="col-lg-8">
          {/* Loan Products */}
          <div className="glass-panel p-4 mb-4">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Banknote size={20} className="text-success" />
              {lbl('Agricultural Loan Products', 'வேளாண் கடன் திட்டங்கள்', 'कृषि ऋण उत्पाद')}
            </h5>
            <div className="d-flex flex-column gap-3">
              {loanProducts.map(loan => (
                <div key={loan.id} className="glass-panel p-3" style={{ borderLeft: `3px solid ${loan.color}` }}>
                  <div className="d-flex align-items-start justify-content-between gap-2 flex-wrap">
                    <div className="d-flex align-items-center gap-2">
                      <span className="fs-4">{loan.icon}</span>
                      <div>
                        <span className="badge rounded-pill px-2 py-1 me-1" style={{ background: `${loan.color}20`, color: loan.color, fontSize: '10px' }}>{loan.bank}</span>
                        <h6 className="fw-bold mb-0 mt-1" style={{ color: 'var(--text-primary)', fontSize: '14px' }}>
                          {lbl(loan.name_en, loan.name_ta, loan.name_hi)}
                        </h6>
                      </div>
                    </div>
                    <div className="d-flex gap-3 text-center align-items-center flex-shrink-0" style={{ fontSize: '12px' }}>
                      <div>
                        <div className="text-secondary">{lbl('Rate', 'வட்டி', 'दर')}</div>
                        <div className="fw-bold text-success">{loan.rate}%</div>
                      </div>
                      <div>
                        <div className="text-secondary">{lbl('Max', 'அதிகம்', 'अधिकतम')}</div>
                        <div className="fw-bold" style={{ color: 'var(--text-primary)' }}>₹{(loan.max / 100000).toFixed(loan.max >= 10000000 ? 1 : 1)}L{loan.max >= 10000000 ? '+' : ''}</div>
                      </div>
                    </div>
                  </div>
                  {/* Expand details */}
                  <button
                    className="btn btn-link p-0 mt-2 text-secondary d-flex align-items-center gap-1"
                    style={{ fontSize: '12px', textDecoration: 'none' }}
                    onClick={() => setExpandedLoan(expandedLoan === loan.id ? null : loan.id)}
                  >
                    {expandedLoan === loan.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {lbl('View Details', 'விவரங்கள் பார்க்க', 'विवरण देखें')}
                  </button>
                  {expandedLoan === loan.id && (
                    <div className="mt-2 p-3 rounded-3" style={{ background: 'var(--bg-secondary)', fontSize: '13px' }}>
                      <p className="text-secondary mb-2">{lbl(loan.desc_en, loan.desc_ta, loan.desc_hi)}</p>
                      <div className="d-flex gap-3 flex-wrap">
                        <span className="text-secondary">
                          <strong>{lbl('Eligibility:', 'தகுதி:', 'पात्रता:')}</strong> {loan.eligibility_en}
                        </span>
                        <span className="text-secondary">
                          <strong>{lbl('Tenure:', 'காலம்:', 'अवधि:')}</strong> {loan.tenure} {lbl('yrs', 'ஆண்டு', 'वर्ष')}
                        </span>
                      </div>
                      <div className="d-flex gap-2 mt-2 flex-wrap">
                        <a href={`tel:${loan.phone}`} className="btn btn-sm btn-outline-success rounded-pill px-3 d-flex align-items-center gap-1" style={{ fontSize: '12px' }}>
                          <Phone size={12} /> {loan.phone}
                        </a>
                        <a href={loan.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary rounded-pill px-3 d-flex align-items-center gap-1" style={{ fontSize: '12px' }}>
                          <ExternalLink size={12} /> {lbl('Apply Online', 'ஆன்லைனில் விண்ணப்பிக்க', 'ऑनलाइन आवेदन')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Insurance */}
          <div className="glass-panel p-4 mb-4">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <ShieldCheck size={20} className="text-success" />
              {lbl('Crop Insurance Plans', 'பயிர் காப்பீட்டு திட்டங்கள்', 'फसल बीमा योजनाएं')}
            </h5>
            <div className="row g-3">
              {insurancePlans.map(ins => (
                <div key={ins.id} className="col-md-4">
                  <div className="glass-panel p-3 h-100" style={{ borderTop: `3px solid ${ins.color}` }}>
                    <span className="badge rounded-pill mb-2 px-2 py-1" style={{ background: `${ins.color}20`, color: ins.color, fontSize: '10px' }}>{ins.provider}</span>
                    <h6 className="fw-bold mb-2" style={{ color: 'var(--text-primary)', fontSize: '13px' }}>{lbl(ins.name_en, ins.name_ta, ins.name_hi)}</h6>
                    <div className="text-secondary small mb-2">{lbl(ins.coverage_en, ins.coverage_ta, ins.coverage_hi)}</div>
                    <div className="d-flex align-items-center justify-content-between mt-auto">
                      <span className="text-success fw-bold small">{lbl('Premium', 'கட்டணம்', 'प्रीमियम')}: {ins.premium}</span>
                      <a href={ins.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-success rounded-pill px-2 py-1" style={{ fontSize: '11px' }}>
                        {lbl('Details', 'விவரம்', 'विवरण')} →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Digital Payments */}
          <div className="glass-panel p-4">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <CreditCard size={20} className="text-success" />
              {lbl('Digital Banking Tips for Farmers', 'விவசாயிகளுக்கு டிஜிட்டல் வங்கி குறிப்புகள்', 'किसानों के लिए डिजिटल बैंकिंग टिप्स')}
            </h5>
            <div className="row g-3">
              {digitalPaymentTips.map((tip, i) => (
                <div key={i} className="col-md-6">
                  <div className="d-flex gap-3 align-items-start p-3 glass-panel">
                    <span className="fs-4">{tip.icon}</span>
                    <p className="text-secondary small mb-0">{lbl(tip.en, tip.ta, tip.hi)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: EMI Calculator */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 sticky-top" style={{ top: '80px' }}>
            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Calculator size={20} className="text-success" />
              {lbl('EMI Loan Calculator', 'EMI கடன் கணக்கீடு', 'EMI ऋण कैलकुलेटर')}
            </h5>
            <form onSubmit={calculateEmi}>
              <div className="mb-3">
                <label className="form-label text-secondary small">{lbl('Loan Amount (₹)', 'கடன் தொகை (₹)', 'ऋण राशि (₹)')}</label>
                <input type="number" required min="1000" value={principal}
                  onChange={e => setPrincipal(e.target.value)}
                  className="form-control glass-input shadow-none" placeholder="e.g. 100000" />
              </div>
              <div className="mb-3">
                <label className="form-label text-secondary small">{lbl('Interest Rate (% per annum)', 'வட்டி விகிதம் (% ஆண்டுக்கு)', 'ब्याज दर (% प्रतिवर्ष)')}</label>
                <input type="number" required step="0.1" min="0.1" value={rate}
                  onChange={e => setRate(e.target.value)}
                  className="form-control glass-input shadow-none" placeholder="e.g. 7" />
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {[4, 7, 8.5, 12].map(r => (
                    <button key={r} type="button" onClick={() => setRate(String(r))}
                      className={`btn btn-sm rounded-pill py-0 px-2 ${Number(rate) === r ? 'btn-success' : 'btn-outline-secondary'}`}
                      style={{ fontSize: '11px' }}>{r}%</button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label text-secondary small">{lbl('Loan Tenure (Years)', 'கடன் காலம் (ஆண்டுகள்)', 'ऋण अवधि (वर्ष)')}</label>
                <input type="number" required min="1" max="30" value={years}
                  onChange={e => setYears(e.target.value)}
                  className="form-control glass-input shadow-none" placeholder="e.g. 5" />
              </div>
              <button type="submit" className="btn btn-glass w-100 py-2 mb-3">
                {lbl('Calculate EMI', 'EMI கணக்கிடு', 'EMI कैलकुलेट करें')}
              </button>
            </form>

            {emi && (
              <div className="rounded-4 p-3" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="text-center mb-3">
                  <div className="text-secondary small">{lbl('Monthly EMI', 'மாதாந்திர EMI', 'मासिक EMI')}</div>
                  <div className="text-success fw-bold fs-2">₹{emi.toLocaleString('en-IN')}</div>
                </div>
                <hr className="border-secondary border-opacity-20 my-2" />
                <div className="d-flex justify-content-between" style={{ fontSize: '13px' }}>
                  <span className="text-secondary">{lbl('Principal', 'அசல்', 'मूलधन')}</span>
                  <span style={{ color: 'var(--text-primary)' }}>₹{Number(principal).toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between mt-1" style={{ fontSize: '13px' }}>
                  <span className="text-secondary">{lbl('Total Interest', 'மொத்த வட்டி', 'कुल ब्याज')}</span>
                  <span className="text-warning">₹{totalInterest.toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between mt-1 fw-bold" style={{ fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-primary)' }}>{lbl('Total Payable', 'மொத்த செலுத்தவேண்டிய தொகை', 'कुल देय')}</span>
                  <span className="text-success">₹{(Number(principal) + totalInterest).toLocaleString('en-IN')}</span>
                </div>
                <div className="text-secondary text-center mt-2" style={{ fontSize: '11px' }}>
                  {lbl(`@ ${rate}% for ${years} yrs`, `${years} ஆண்டுக்கு ${rate}% வட்டி`, `${years} वर्ष @ ${rate}%`)}
                </div>
              </div>
            )}

            {/* Quick Links */}
            <div className="mt-4">
              <div className="text-secondary small fw-semibold mb-2">{lbl('Quick Links', 'விரைவு இணைப்புகள்', 'त्वरित लिंक')}</div>
              {[
                { label: lbl('PM-KISAN Apply', 'PM-KISAN விண்ணப்பம்', 'PM-KISAN आवेदन'), url: 'https://pmkisan.gov.in' },
                { label: lbl('Kisan Credit Card', 'கிசான் கிரெடிட் கார்டு', 'किसान क्रेडिट कार्ड'), url: 'https://www.nabard.org' },
                { label: lbl('PMFBY Insurance', 'PMFBY காப்பீடு', 'PMFBY बीमा'), url: 'https://pmfby.gov.in' },
                { label: lbl('Govt Schemes', 'அரசு திட்டங்கள்', 'सरकारी योजनाएं'), url: '/schemes' }
              ].map((link, i) => (
                <a key={i} href={link.url} target={link.url.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="d-flex align-items-center justify-content-between p-2 rounded-3 text-decoration-none mb-1"
                  style={{ fontSize: '12px', background: 'var(--bg-secondary)', color: 'var(--text-primary)', transition: 'all 0.2s' }}>
                  <span>{link.label}</span>
                  <ExternalLink size={12} className="text-secondary" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banking;
