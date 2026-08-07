import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FileText, UploadCloud, CheckCircle, Sprout, Leaf } from 'lucide-react';
import cropService from '../services/cropService';

const Reports = () => {
  const { t } = useAuth();
  
  const [reportFile, setReportFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [soilAnalysis, setSoilAnalysis] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setReportFile(file);
      setSoilAnalysis(null);
      setError('');
    }
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!reportFile) {
      setError('Please select a soil test report document.');
      return;
    }

    setScanning(true);
    setError('');

    // Simulate AI document scan extraction
    setTimeout(() => {
      setSoilAnalysis({
        npk: { n: 95, p: 18, k: 160 },
        ph: 6.8,
        organic_carbon: '0.45% (Medium)',
        micronutrients: 'Zinc: Deficient | Boron: Optimal | Iron: Optimal',
        recommended_crops: ['Paddy (Ponni)', 'Turmeric (Erode Local)', 'Moringa (Drumstick)'],
        recommended_fertilizers: 'Apply Urea @ 60kg/acre, Single Super Phosphate @ 120kg/acre, and Zinc Sulphate @ 10kg/acre.'
      });
      setScanning(false);
    }, 2500);
  };

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <FileText size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">AI Soil Test Report Analyzer</h2>
      </div>

      <div className="row g-4">
        {/* Document Uploader */}
        <div className="col-lg-5">
          <div className="glass-panel p-4">
            <h5 className="fw-bold mb-3 text-white">Upload Soil Document</h5>
            <form onSubmit={handleAnalyze}>
              <div className="mb-4">
                <div className="scan-container text-center p-5 border border-secondary border-opacity-10 rounded-4 position-relative" style={{ background: 'rgba(0,0,0,0.1)' }}>
                  {scanning && <div className="scan-bar"></div>}
                  
                  {reportFile ? (
                    <div>
                      <FileText size={48} className="text-success mb-2 mx-auto" />
                      <h6 className="text-white mb-1">{reportFile.name}</h6>
                      <small className="text-secondary">{(reportFile.size / 1024).toFixed(1)} KB</small>
                    </div>
                  ) : (
                    <div>
                      <UploadCloud size={48} className="text-secondary mb-2 mx-auto" />
                      <h6 className="text-white mb-1">Upload PDF or soil test image</h6>
                      <small className="text-secondary">Max file size: 10MB</small>
                    </div>
                  )}

                  <input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={handleFileChange}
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
                className="btn btn-glass w-100 py-3"
              >
                {scanning ? 'Extracting Chemical Metrics...' : 'Analyze Soil Report'}
              </button>
            </form>
          </div>
        </div>

        {/* Diagnostic Results */}
        <div className="col-lg-7">
          {scanning ? (
            <div className="glass-panel p-5 text-center d-flex flex-column align-items-center justify-content-center h-100" style={{ minHeight: '350px' }}>
              <div className="glow-dot mb-3" style={{ width: '20px', height: '20px' }}></div>
              <h5 className="text-white">AI Soil Parser is active</h5>
              <p className="text-secondary small px-5">
                Reading document metadata, parsing NPK indices, extracting pH scales and identifying trace deficiencies. Please stand by...
              </p>
            </div>
          ) : soilAnalysis ? (
            <div className="glass-panel p-4 h-100">
              <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-10 pb-3 mb-3">
                <div>
                  <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 font-monospace mb-2 text-uppercase">Analysis Complete</span>
                  <h4 className="fw-bold text-white mb-0">Soil Report Summary</h4>
                </div>
                <div className="text-end">
                  <span className="text-success fw-bold fs-5">pH {soilAnalysis.ph}</span>
                  <small className="text-secondary d-block" style={{ fontSize: '10px' }}>Neutral Soil</small>
                </div>
              </div>

              {/* Chemical Metrics */}
              <div className="row g-3 mb-4">
                <div className="col-4">
                  <div className="p-2 rounded-4 bg-dark bg-opacity-35 text-center">
                    <span className="text-secondary small d-block">Nitrogen (N)</span>
                    <span className="text-warning fw-bold fs-6">{soilAnalysis.npk.n} kg/ac (Low)</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 rounded-4 bg-dark bg-opacity-35 text-center">
                    <span className="text-secondary small d-block">Phosphorus (P)</span>
                    <span className="text-warning fw-bold fs-6">{soilAnalysis.npk.p} kg/ac (Low)</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 rounded-4 bg-dark bg-opacity-35 text-center">
                    <span className="text-secondary small d-block">Potash (K)</span>
                    <span className="text-success fw-bold fs-6">{soilAnalysis.npk.k} kg/ac (Optimal)</span>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <h6 className="text-success fw-bold mb-1">Organic Carbon Ratio</h6>
                <p className="text-secondary small">{soilAnalysis.organic_carbon}</p>
              </div>

              <div className="mb-3">
                <h6 className="text-success fw-bold mb-1">Micronutrients & Deficiencies</h6>
                <p className="text-secondary small">{soilAnalysis.micronutrients}</p>
              </div>

              <div className="mb-3">
                <h6 className="text-success fw-bold mb-1 d-flex align-items-center gap-1">
                  <Sprout size={16} />
                  <span>Recommended Crops</span>
                </h6>
                <div className="d-flex gap-2">
                  {soilAnalysis.recommended_crops.map((c, i) => (
                    <span key={i} className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-20 px-3 py-2 rounded-pill font-semibold">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-4 d-flex align-items-center gap-3" style={{ background: 'rgba(0,0,0,0.15)', border: '1px solid var(--panel-border)' }}>
                <Leaf className="text-success" size={28} />
                <div>
                  <h6 className="mb-0 text-white font-semibold">Recommended Fertilization:</h6>
                  <small className="text-secondary">{soilAnalysis.recommended_fertilizers}</small>
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-5 text-center d-flex flex-column align-items-center justify-content-center h-100" style={{ minHeight: '350px' }}>
              <FileText size={48} className="text-secondary mb-3" />
              <h5 className="text-white">Awaiting soil report document</h5>
              <p className="text-secondary small px-5">
                Upload your local laboratory soil report document (PDF, PNG, or JPG chart) on the left panel to run the AI information extractor.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
