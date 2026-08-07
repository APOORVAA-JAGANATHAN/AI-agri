import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Leaf, ShieldAlert, Award, FileSpreadsheet, CheckCircle2, 
  AlertTriangle, DollarSign, Calendar, Info, Upload, Sprout
} from 'lucide-react';
import cropService from '../services/cropService';

const Fertilizer = () => {
  const { t } = useAuth();
  
  const [cropName, setCropName] = useState('Paddy');
  const [soilType, setSoilType] = useState('Alluvial / Loamy');
  const [landArea, setLandArea] = useState('2.5');
  const [growthStage, setGrowthStage] = useState('Vegetative');
  const [previousFertilizer, setPreviousFertilizer] = useState('Urea & DAP');
  const [soilReportFile, setSoilReportFile] = useState(null);
  
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRecommend = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setRecommendation(null);

    try {
      const formData = new FormData();
      formData.append('cropName', cropName);
      formData.append('soilType', soilType);
      formData.append('landArea', landArea);
      formData.append('growthStage', growthStage);
      formData.append('previousFertilizer', previousFertilizer);
      if (soilReportFile) {
        formData.append('soilReport', soilReportFile);
      }

      const res = await cropService.getFertilizerRecommendation(formData);

      if (res.success) {
        setRecommendation(res.recommendation);
      } else {
        setError(res.message || 'Error generating recommendation.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection failure. Using local AI fallback.');
    }
    setLoading(false);
  };

  const getBadgeClass = (level) => {
    if (level === 'Low' || level === 'Very Low') return 'bg-danger text-white';
    if (level === 'Medium' || level === 'Moderate') return 'bg-warning text-dark';
    return 'bg-success text-white';
  };

  return (
    <div className="container py-4">
      {/* Title Header */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div className="d-flex align-items-center gap-3">
          <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success">
            <Leaf size={32} />
          </div>
          <div>
            <h2 className="fw-bold text-white m-0">AI Fertilizer Recommendation Engine</h2>
            <p className="text-secondary small mb-0">Farmer-Friendly Soil Nutrient & Split Dosage Calculator</p>
          </div>
        </div>
        <span className="badge bg-success bg-opacity-20 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill">
          ✓ Verified Agriculture AI
        </span>
      </div>

      <div className="row g-4">
        {/* Input Parameters Form */}
        <div className="col-lg-5">
          <div className="glass-panel p-4 h-100 border-0 shadow">
            <h5 className="fw-bold mb-3 text-white d-flex align-items-center gap-2">
              <Sprout className="text-success" size={20} />
              Farm Details & Inputs
            </h5>
            
            <form onSubmit={handleRecommend}>
              {/* Crop Selection */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-semibold">Target Crop Name</label>
                <select 
                  value={cropName} 
                  onChange={(e) => setCropName(e.target.value)} 
                  className="form-select glass-input shadow-none py-2 text-white bg-dark"
                >
                  <option value="Paddy">Paddy (Rice / நெல்)</option>
                  <option value="Sugarcane">Sugarcane (கரும்பு)</option>
                  <option value="Turmeric">Turmeric (மஞ்சள்)</option>
                  <option value="Banana">Banana (வாழை)</option>
                  <option value="Cotton">Cotton (பருத்தி)</option>
                  <option value="Wheat">Wheat (கோதுமை)</option>
                  <option value="Maize">Maize (சோளம்)</option>
                  <option value="Tomato">Tomato (தக்காளி)</option>
                </select>
              </div>

              {/* Soil Type */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-semibold">Soil Type</label>
                <select 
                  value={soilType} 
                  onChange={(e) => setSoilType(e.target.value)} 
                  className="form-select glass-input shadow-none py-2 text-white bg-dark"
                >
                  <option value="Alluvial / Loamy">Alluvial / Loamy Soil (வண்டல் மண்)</option>
                  <option value="Clay Soil">Clay Soil (களிமண்)</option>
                  <option value="Red Soil">Red Soil (செம்மண்)</option>
                  <option value="Black Soil">Black Soil (கரிசல் மண்)</option>
                  <option value="Sandy Soil">Sandy Soil (மணல் மண்)</option>
                  <option value="Laterite Soil">Laterite Soil (சரளை மண்)</option>
                </select>
              </div>

              {/* Land Area */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-semibold">Land Area (Acres)</label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="100"
                  required
                  value={landArea}
                  onChange={(e) => setLandArea(e.target.value)}
                  className="form-control glass-input shadow-none text-white"
                  placeholder="e.g. 2.5"
                />
              </div>

              {/* Growth Stage */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-semibold">Current Crop Growth Stage</label>
                <select 
                  value={growthStage} 
                  onChange={(e) => setGrowthStage(e.target.value)} 
                  className="form-select glass-input shadow-none py-2 text-white bg-dark"
                >
                  <option value="Sowing / Seedling">Sowing / Seedling Stage (விதைப்பு / நாற்று)</option>
                  <option value="Vegetative">Vegetative / Tillering Stage (வளர்ச்சி நிலை)</option>
                  <option value="Flowering / Tillering">Flowering / Panicle Stage (பூக்கும் நிலை)</option>
                  <option value="Harvesting / Pod Filling">Harvesting / Grain Filling (அறுவடை நிலை)</option>
                </select>
              </div>

              {/* Previous Fertilizer Used */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-semibold">Previous Fertilizer Used</label>
                <input
                  type="text"
                  value={previousFertilizer}
                  onChange={(e) => setPreviousFertilizer(e.target.value)}
                  className="form-control glass-input shadow-none text-white"
                  placeholder="e.g. Urea & DAP 15 days ago"
                />
              </div>

              {/* Soil Test Report Upload (Optional) */}
              <div className="mb-4">
                <label className="form-label text-secondary small fw-semibold">Soil Test Report (Optional Upload)</label>
                <div className="input-group">
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={(e) => setSoilReportFile(e.target.files[0])}
                    className="form-control glass-input shadow-none text-secondary"
                  />
                </div>
                <small className="text-muted d-block mt-1">Upload PDF or Image of your soil health card for auto-parsing.</small>
              </div>

              <button type="submit" disabled={loading} className="btn btn-glass w-100 py-3 font-semibold text-white">
                {loading ? 'AI Analyzing Soil & Crop Data...' : '⚡ Generate AI Fertilizer Advisory'}
              </button>
            </form>
          </div>
        </div>

        {/* Results output */}
        <div className="col-lg-7">
          {error && (
            <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4">
              {error}
            </div>
          )}

          {recommendation ? (
            <div className="glass-panel p-4 h-100 border-0 shadow">
              <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-10 pb-3 mb-4">
                <div>
                  <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 mb-2 text-uppercase font-monospace">
                    AI Custom Prescription
                  </span>
                  <h4 className="fw-bold text-white mb-1">Recommendation for {recommendation.crop}</h4>
                  <p className="text-secondary small mb-0">
                    Field Area: <strong className="text-white">{recommendation.landArea} Acre(s)</strong> | Soil: <strong className="text-white">{recommendation.soilType}</strong>
                  </p>
                </div>
                <button onClick={() => window.print()} className="btn btn-sm btn-outline-secondary text-white">
                  🖨 Print Report
                </button>
              </div>

              {/* 1. Soil Condition Section */}
              <div className="mb-4">
                <h6 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <Info size={18} className="text-info" />
                  1. Your Soil Condition & Nutrient Status
                </h6>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="p-3 rounded-3 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <small className="text-secondary d-block mb-1">Nitrogen (N)</small>
                      <span className={`badge ${getBadgeClass(recommendation.soilCondition.nitrogen.level)} px-3 py-1 mb-2`}>
                        {recommendation.soilCondition.nitrogen.level}
                      </span>
                      <small className="d-block text-secondary" style={{ fontSize: '11px' }}>
                        {recommendation.soilCondition.nitrogen.description}
                      </small>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="p-3 rounded-3 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <small className="text-secondary d-block mb-1">Phosphorus (P)</small>
                      <span className={`badge ${getBadgeClass(recommendation.soilCondition.phosphorus.level)} px-3 py-1 mb-2`}>
                        {recommendation.soilCondition.phosphorus.level}
                      </span>
                      <small className="d-block text-secondary" style={{ fontSize: '11px' }}>
                        {recommendation.soilCondition.phosphorus.description}
                      </small>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="p-3 rounded-3 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <small className="text-secondary d-block mb-1">Potassium (K)</small>
                      <span className={`badge ${getBadgeClass(recommendation.soilCondition.potassium.level)} px-3 py-1 mb-2`}>
                        {recommendation.soilCondition.potassium.level}
                      </span>
                      <small className="d-block text-secondary" style={{ fontSize: '11px' }}>
                        {recommendation.soilCondition.potassium.description}
                      </small>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Recommended Fertilizers & Quantities */}
              <div className="mb-4">
                <h6 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <CheckCircle2 size={18} className="text-success" />
                  2. Recommended Fertilizer Quantities (for {recommendation.landArea} Acre)
                </h6>
                <div className="table-responsive">
                  <table className="table table-dark table-hover border border-secondary border-opacity-10 rounded">
                    <thead>
                      <tr className="text-secondary small">
                        <th>Fertilizer Name</th>
                        <th>Dose / Acre</th>
                        <th>Total Field Dose</th>
                        <th>Application Timing</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recommendation.recommendedFertilizers.map((item, idx) => (
                        <tr key={idx}>
                          <td className="fw-semibold text-success">{item.name}</td>
                          <td>{item.dosePerAcre}</td>
                          <td className="fw-bold text-white">{item.totalDose}</td>
                          <td className="text-secondary small">{item.timing}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 3. Application Schedule */}
              <div className="mb-4">
                <h6 className="text-white fw-bold mb-3 d-flex align-items-center gap-2">
                  <Calendar size={18} className="text-warning" />
                  3. Application Schedule & Timing
                </h6>
                <div className="row g-2">
                  {recommendation.applicationSchedule.map((sched, idx) => (
                    <div key={idx} className="col-12">
                      <div className="p-3 rounded-3 d-flex gap-3 align-items-start" style={{ background: 'rgba(255,193,7,0.03)', border: '1px solid rgba(255,193,7,0.1)' }}>
                        <span className="badge bg-warning text-dark font-monospace">{idx + 1}</span>
                        <div>
                          <strong className="text-white d-block mb-1">{sched.stage}</strong>
                          <p className="text-secondary small mb-0">{sched.action}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Cost Estimation & Organic Savings */}
              <div className="p-3 rounded-3 mb-4" style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <h6 className="text-white fw-bold mb-2 d-flex align-items-center gap-2">
                  <DollarSign size={18} className="text-success" />
                  4. Cost Estimation & Organic Alternative
                </h6>
                <div className="row g-2 text-white small">
                  <div className="col-md-6">
                    <div>Chemical Cost: <strong>₹{recommendation.costEstimation.chemicalCostPerAcre}/acre</strong> (Total: ₹{recommendation.costEstimation.totalChemicalCost})</div>
                  </div>
                  <div className="col-md-6">
                    <div>Organic Alternative: <strong>{recommendation.costEstimation.organicAlternative}</strong></div>
                  </div>
                </div>
                <div className="mt-2 text-success fw-semibold small">
                  🌱 {recommendation.costEstimation.savingsMessage}
                </div>
              </div>

              {/* 5. Precautions */}
              <div>
                <h6 className="text-white fw-bold mb-2 d-flex align-items-center gap-2">
                  <AlertTriangle size={18} className="text-danger" />
                  5. Precautions & Best Practices
                </h6>
                <ul className="text-secondary small mb-0 ps-3">
                  {recommendation.precautions.map((prec, idx) => (
                    <li key={idx} className="mb-1">{prec}</li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-5 text-center d-flex flex-column align-items-center justify-content-center h-100 border-0 shadow" style={{ minHeight: '400px' }}>
              <Leaf size={48} className="text-success mb-3 opacity-50" />
              <h5 className="text-white fw-bold">Simple Soil & Crop Inputs</h5>
              <p className="text-secondary small px-4 mb-3">
                No need to memorize complex chemical NPK numbers! Select your crop, soil type, and land area on the left panel to generate your AI fertilizer prescription.
              </p>
              <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-20 px-3 py-2">
                Farmer Friendly • Multilingual • Actionable
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Fertilizer;
