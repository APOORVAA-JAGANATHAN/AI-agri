import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Activity, ShieldAlert, Award, FileText, Settings, Heart, Cpu, Thermometer } from 'lucide-react';
import api from '../services/api';
import Loading from '../components/Loading';

const DigitalTwin = () => {
  const { t } = useAuth();
  const [twin, setTwin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTwin = async () => {
      try {
        const res = await api.get('/reports/digital-twin');
        if (res.success) {
          setTwin(res.digitalTwin);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchTwin();
  }, []);

  if (loading) return <Loading />;
  if (!twin) return <div className="text-secondary p-5 text-center">Failed to load Digital Twin.</div>;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Cpu size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">AI Farm Digital Twin 🌱</h2>
      </div>

      <div className="row g-4">
        {/* Farm health score card */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 text-center h-100 border-success border-opacity-25 d-flex flex-column justify-content-center align-items-center">
            <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 font-monospace mb-4 text-uppercase">
              Virtual Profile Active
            </span>
            
            {/* Animated circular meter */}
            <div className="position-relative mb-4 d-flex align-items-center justify-content-center" style={{ width: '160px', height: '160px' }}>
              <svg className="w-100 h-100" viewBox="0 0 36 36">
                <path
                  className="text-secondary text-opacity-10"
                  strokeWidth="3.5"
                  stroke="rgba(255, 255, 255, 0.05)"
                  fill="none"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-success animate-draw-circle"
                  strokeDasharray={`${twin.farm_health_score}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="#10b981"
                  fill="none"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="position-absolute d-flex flex-column align-items-center justify-content-center">
                <span className="fs-1 fw-extrabold text-white" style={{ fontFamily: 'Outfit' }}>{twin.farm_health_score}%</span>
                <span className="text-secondary small text-uppercase" style={{ fontSize: '10px' }}>Health Score</span>
              </div>
            </div>

            <p className="text-secondary small mb-0 px-3">
              Your farm is performing optimally. Nitrogen levels are sufficient but potassium could be optimized for tomato cultivation.
            </p>
          </div>
        </div>

        {/* Soil Condition & recommendation */}
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100 border-success border-opacity-15">
            <h4 className="fw-bold text-white mb-3">AI Diagnostic Summary</h4>
            
            <div className="p-3 rounded-4 mb-4" style={{ background: 'rgba(16,185,129,0.02)', border: '1px solid rgba(16,185,129,0.1)' }}>
              <h6 className="text-success fw-bold mb-1">AI Soil Cultivation Recommendation:</h6>
              <p className="text-white small mb-0 fw-semibold">{twin.ai_recommendation}</p>
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <h6 className="text-secondary small text-uppercase fw-bold mb-2">Soil Chemistry Index</h6>
                <div className="p-3 rounded-4 bg-dark bg-opacity-35" style={{ fontSize: '13px' }}>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">NPK Value:</span>
                    <span className="text-white fw-bold">{twin.soil_condition.npk}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">pH Scale:</span>
                    <span className="text-success fw-bold">{twin.soil_condition.ph}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">Organic Carbon:</span>
                    <span className="text-white fw-bold">{twin.soil_condition.organic_carbon}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-secondary">Soil Moisture:</span>
                    <span className="text-white fw-bold">{twin.soil_condition.moisture}</span>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <h6 className="text-secondary small text-uppercase fw-bold mb-2">Expenses Breakdown (Acre)</h6>
                <div className="p-3 rounded-4 bg-dark bg-opacity-35 text-center" style={{ fontSize: '13px' }}>
                  <div className="row g-2">
                    <div className="col-6">
                      <div className="p-2 rounded-3 bg-dark bg-opacity-40">
                        <span className="text-secondary d-block" style={{ fontSize: '10px' }}>Seeds:</span>
                        <strong className="text-white">₹{twin.expenses.seeds}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-2 rounded-3 bg-dark bg-opacity-40">
                        <span className="text-secondary d-block" style={{ fontSize: '10px' }}>Fertilizers:</span>
                        <strong className="text-white">₹{twin.expenses.fertilizers}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-2 rounded-3 bg-dark bg-opacity-40">
                        <span className="text-secondary d-block" style={{ fontSize: '10px' }}>Labor Work:</span>
                        <strong className="text-white">₹{twin.expenses.labor}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-2 rounded-3 bg-dark bg-opacity-40">
                        <span className="text-secondary d-block" style={{ fontSize: '10px' }}>Irrigation:</span>
                        <strong className="text-white">₹{twin.expenses.irrigation}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="row g-4 mt-2">
        {/* Crop History Timeline */}
        <div className="col-md-6">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Historical Yield Timeline</h5>
            <div className="position-relative ps-3" style={{ borderLeft: '2px solid rgba(16, 185, 129, 0.15)' }}>
              {twin.crop_history.map((hist, i) => (
                <div key={i} className="mb-4 position-relative">
                  <div className="position-absolute rounded-circle bg-success" style={{ width: '10px', height: '10px', left: '-21px', top: '6px' }}></div>
                  <h6 className="text-white fw-bold mb-1">{hist.year}: {hist.crop}</h6>
                  <span className="text-secondary small d-block">Tonnage: {hist.yield}</span>
                  <span className="text-success fw-bold small">Net Income Profit: ₹{hist.profit.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Disease History log */}
        <div className="col-md-6">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Foliar Disease Log</h5>
            {twin.disease_history.map((d, i) => (
              <div key={i} className="p-3 mb-2 rounded-4 bg-dark bg-opacity-35 border border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-white fw-bold mb-1">{d.disease} in {d.crop}</h6>
                  <span className="text-secondary small d-block">Detected on: {d.date}</span>
                </div>
                <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 px-3 py-1 rounded-pill small">
                  {d.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalTwin;
