import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Scan, UploadCloud, MapPin, AlertTriangle, ShieldCheck, 
  Leaf, Info, PlusCircle, CheckCircle, Award
} from 'lucide-react';
import predictionService from '../services/predictionService';

const DiseasePrediction = () => {
  const { language, t } = useAuth();
  const [crop, setCrop] = useState('Paddy');
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError('');
    }
  };

  const handleScan = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setError(language === 'ta' ? 'தயவுசெய்து ஒரு தாவரப் படத்தை முதலில் பதிவேற்றவும்.' : 'Please upload a leaf/plant photo first.');
      return;
    }

    setScanning(true);
    setError('');
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('crop', crop);

      // Simulate a 2.5s analysis delay for UX realism
      setTimeout(async () => {
        try {
          const res = await predictionService.detectDisease(formData);
          if (res.success) {
            setResult(res.result);
          } else {
            setError(res.message || 'Error processing diagnostic scan.');
          }
          setScanning(false);
        } catch (err) {
          setError('API request failure.');
          setScanning(false);
        }
      }, 2500);

    } catch (err) {
      setError('Error setting up image scanner.');
      setScanning(false);
    }
  };

  const lbl = (en, ta, hi) => language === 'ta' ? ta : language === 'hi' ? hi : en;

  // Severity color maps
  const getSeverityBadgeClass = (severity) => {
    if (severity === 'Severe') return 'bg-danger text-danger border-danger';
    if (severity === 'Moderate') return 'bg-warning text-warning border-warning';
    return 'bg-success text-success border-success';
  };

  return (
    <div className="container-fluid py-4">
      {/* Page Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <Scan size={36} className="text-success" />
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>
            {lbl('AI Crop Disease & Pest Diagnosis', 'ஏஐ பயிர் நோய் & பூச்சி கண்டறிதல்', 'एआई फसल रोग और कीट पहचान')}
          </h2>
          <p className="text-secondary small mb-0">
            {lbl('Scan crop leaves to identify diseases, whiteflies, thrips, severity and recover treatments', 'இலைகளை ஸ்கேன் செய்து நோய்கள், பூச்சிகள், பாதிப்பு மற்றும் தீர்வுகளை கண்டறியவும்', 'रोगों, कीटों, गंभीरता और उपचार की पहचान करने के लिए पत्तियों को स्कैन करें')}
          </p>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Upload Panel */}
        <div className="col-lg-5">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">
              {lbl('Scan Configurations', 'ஸ்கேன் அளவுருக்கள்', 'स्कैन पैरामीटर')}
            </h5>
            <form onSubmit={handleScan}>
              {/* Crop selection */}
              <div className="mb-3">
                <label className="form-label text-secondary small">
                  {lbl('Select Crop / Plant Category', 'பயிர் / தாவர வகையைத் தேர்ந்தெடுக்கவும்', 'फसल / संयंत्र श्रेणी चुनें')}
                </label>
                <select 
                  value={crop} 
                  onChange={(e) => setCrop(e.target.value)} 
                  className="form-select glass-input shadow-none"
                >
                  <option value="Paddy" className="bg-dark text-white">Rice / Paddy (நெல்)</option>
                  <option value="Coconut" className="bg-dark text-white">Coconut (தென்னை)</option>
                  <option value="Banana" className="bg-dark text-white">Banana (வாழை)</option>
                  <option value="Sugarcane" className="bg-dark text-white">Sugarcane (கரும்பு)</option>
                  <option value="Cotton" className="bg-dark text-white">Cotton (பருத்தி)</option>
                  <option value="Turmeric" className="bg-dark text-white">Turmeric (மஞ்சள்)</option>
                  <option value="Vegetables" className="bg-dark text-white">Vegetables - Tomato, Brinjal, Chilli (காய்கறிகள்)</option>
                  <option value="Fruits" className="bg-dark text-white">Fruits - Mango, Citrus, Grapes (பழங்கள்)</option>
                  <option value="Flowers" className="bg-dark text-white">Flowers - Jasmine, Rose (மலர்கள்)</option>
                  <option value="Spice Crops" className="bg-dark text-white">Spice Crops - Pepper, Cardamom (நறுமணப் பயிர்கள்)</option>
                  <option value="Plantation Crops" className="bg-dark text-white">Plantation Crops - Tea, Coffee (தோட்டப் பயிர்கள்)</option>
                </select>
              </div>

              {/* Upload Box */}
              <div className="mb-4">
                <label className="form-label text-secondary small">
                  {lbl('Upload Leaf / Crop Photo', 'இலை / பயிர் புகைப்படத்தைப் பதிவேற்றவும்', 'पत्ती / फसल फोटो अपलोड करें')}
                </label>
                <div 
                  className="text-center p-4 border border-secondary border-opacity-10 rounded-4 position-relative" 
                  style={{ background: 'rgba(0,0,0,0.15)', minHeight: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
                >
                  {scanning && (
                    <div 
                      className="position-absolute w-100 bg-success opacity-10" 
                      style={{ 
                        height: '4px', 
                        top: '0', 
                        left: '0', 
                        animation: 'scan-motion 2s infinite ease-in-out',
                        boxShadow: '0 0 10px #10b981'
                      }}
                    />
                  )}
                  
                  {previewUrl ? (
                    <div className="position-relative">
                      <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className="img-fluid rounded-3" 
                        style={{ maxHeight: '180px', objectFit: 'contain' }} 
                      />
                      <div className="text-secondary small mt-2">{imageFile.name}</div>
                    </div>
                  ) : (
                    <div>
                      <UploadCloud size={48} className="text-secondary mb-2 mx-auto" />
                      <h6 className="text-white mb-1">{lbl('Drag & drop or click to upload', 'இழுத்து விடவும் அல்லது கிளிக் செய்யவும்', 'खींचें और छोड़ें या अपलोड पर क्लिक करें')}</h6>
                      <small className="text-secondary">Supports JPEG, PNG images up to 5MB</small>
                    </div>
                  )}
                  
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="position-absolute top-0 start-0 w-100 h-100 opacity-0 cursor-pointer"
                    style={{ cursor: 'pointer' }}
                  />
                </div>
              </div>

              {error && (
                <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-3" style={{ fontSize: '13px' }}>
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                disabled={scanning} 
                className="btn btn-glass w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              >
                <Scan size={18} />
                <span>{scanning ? lbl('Analyzing foliage spectral health...', 'இலை சுகாதாரத்தை பகுப்பாய்வு செய்கிறது...', 'पत्ती स्वास्थ्य का विश्लेषण कर रहा है...') : lbl('Scan Crop For Infection', 'பயிரை ஸ்கேன் செய்யவும்', 'संक्रमण के लिए फसल स्कैन करें')}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Diagnostic Output Report */}
        <div className="col-lg-7">
          {scanning ? (
            <div className="glass-panel p-5 text-center d-flex flex-column align-items-center justify-content-center h-100" style={{ minHeight: '350px' }}>
              <div className="glow-dot mb-3" style={{ width: '20px', height: '20px' }}></div>
              <h5 className="text-white fw-bold">{lbl('AI Diagnostic Engine Active', 'ஏஐ கண்டறியும் எஞ்சின் இயங்குகிறது', 'एआई डायग्नोस्टिक इंजन सक्रिय')}</h5>
              <p className="text-secondary small px-5">
                Scanning pixels for fungal lesions, necrotic tissues, whitefly egg deposits, and micro-nutrient chlorosis patterns. Please hold...
              </p>
            </div>
          ) : result ? (
            <div className="glass-panel p-4">
              {/* Top summary header */}
              <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-10 pb-3 mb-3 flex-wrap gap-2">
                <div>
                  <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                    <span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-15 font-monospace text-uppercase" style={{ fontSize: '10px' }}>
                      {result.crop_type}
                    </span>
                    <span className={`badge bg-opacity-10 border border-opacity-15 font-monospace text-uppercase ${getSeverityBadgeClass(result.severity)}`} style={{ fontSize: '10px' }}>
                      {lbl('Severity:', 'பாதிப்பு:', 'गंभीरता:')} {result.severity}
                    </span>
                  </div>
                  <h4 className="fw-bold text-white mb-0">{result.disease_name}</h4>
                </div>
                <div className="text-end flex-shrink-0">
                  <span className="text-success fw-bold fs-4">{result.confidence_score}%</span>
                  <small className="text-secondary d-block" style={{ fontSize: '10px' }}>Match Confidence</small>
                </div>
              </div>

              {/* Diagnosis details */}
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <h6 className="text-success fw-bold mb-1 small d-flex align-items-center gap-1">
                      <Info size={14} />
                      <span>{lbl('Pest Attack Status', 'பூச்சி தாக்குதல் விவரம்', 'कीट हमला स्थिति')}</span>
                    </h6>
                    <p className="text-secondary small mb-0">{result.pest_attack}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <h6 className="text-success fw-bold mb-1 small d-flex align-items-center gap-1">
                      <AlertTriangle size={14} />
                      <span>{lbl('Root Causes & Triggers', 'காரணங்கள் & தூண்டுதல்கள்', 'मूल कारण और ट्रिगर')}</span>
                    </h6>
                    <p className="text-secondary small mb-0">{result.causes}</p>
                  </div>
                </div>
              </div>

              {/* Treatment details */}
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(16,185,129,0.02)', border: '1px solid rgba(16,185,129,0.1)' }}>
                    <h6 className="text-success fw-bold mb-2 font-semibold">{lbl('Organic Remedy (Safe)', 'இயற்கை தீர்வுகள்', 'जैविक उपचार')}</h6>
                    <p className="text-secondary small mb-0">{result.organic_treatment}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(239,68,68,0.02)', border: '1px solid rgba(239,68,68,0.1)' }}>
                    <h6 className="text-danger fw-bold mb-2 font-semibold">{lbl('Chemical Remedy (Standard)', 'வேதியியல் தீர்வுகள்', 'रासायनिक उपचार')}</h6>
                    <p className="text-secondary small mb-0">{result.chemical_treatment}</p>
                  </div>
                </div>
              </div>

              {/* Input details */}
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <h6 className="text-white fw-bold mb-1 small">{lbl('Suitable Recovery Fertilizers', 'பரிந்துரைக்கப்படும் உரங்கள்', 'उपयुक्त पुनर्प्राप्ति उर्वरक')}</h6>
                    <p className="text-secondary small mb-0">{result.suitable_fertilizers}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 rounded-4 h-100" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                    <h6 className="text-white fw-bold mb-1 small">{lbl('Suitable Pesticides / Fungicides', 'பரிந்துரைக்கப்படும் பூச்சிக்கொல்லிகள்', 'उपयुक्त कीटनाशक / कवकनाशी')}</h6>
                    <p className="text-secondary small mb-0">{result.suitable_pesticides}</p>
                  </div>
                </div>
              </div>

              {/* Preventive and recovery */}
              <div className="p-3 rounded-4 mb-3" style={{ background: 'rgba(16,185,129,0.02)', border: '1px solid rgba(16,185,129,0.1)' }}>
                <h6 className="text-success fw-bold mb-1 font-semibold">{lbl('Preventive Measures', 'தடுப்பு முறைகள்', 'बचाव के उपाय')}</h6>
                <p className="text-secondary small mb-0">{result.preventive_measures}</p>
              </div>

              <div className="p-3 rounded-4 mb-3" style={{ background: 'rgba(59,130,246,0.02)', border: '1px solid rgba(59,130,246,0.1)' }}>
                <h6 className="text-primary fw-bold mb-1 font-semibold">{lbl('Recovery Tips', 'மீட்பு குறிப்புகள்', 'पुनर्प्राप्ति युक्तियाँ')}</h6>
                <p className="text-secondary small mb-0">{result.recovery_tips}</p>
              </div>

              {/* Advisory location office */}
              <div className="p-3 rounded-4 d-flex align-items-center gap-3" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid var(--panel-border)' }}>
                <MapPin className="text-success" size={28} />
                <div>
                  <h6 className="mb-0 text-white font-semibold">{lbl('Nearest Advisory Station for Physical Samples:', 'உடல் மாதிரிகளுக்கான தகுதி நிலையம்:', 'भौतिक नमूनों के लिए निकटतम सलाहकार केंद्र:')}</h6>
                  <small className="text-secondary">{result.nearby_office}</small>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-5 text-center d-flex flex-column align-items-center justify-content-center h-100" style={{ minHeight: '350px' }}>
              <Scan size={48} className="text-secondary mb-3" />
              <h5 className="text-white fw-bold">{lbl('Awaiting Crop Leaf Upload', 'பயிர் இலை பதிவேற்றத்தை எதிர்பார்க்கிறது', 'फसल पत्ती अपलोड की प्रतीक्षा है')}</h5>
              <p className="text-secondary small px-5">
                Upload a clear leaf photo showing discoloration, necrotic spots, or insect activity on the left panel, choose its category, and click scan.
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Scan movement keyframe style injection */}
      <style>{`
        @keyframes scan-motion {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
      `}</style>
    </div>
  );
};

export default DiseasePrediction;
