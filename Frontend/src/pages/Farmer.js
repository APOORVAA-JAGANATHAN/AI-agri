import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sprout, User, CheckCircle, ClipboardList, HelpCircle } from 'lucide-react';
import predictionService from '../services/predictionService';
import authService from '../services/authService';
import Loading from '../components/Loading';

const FarmerPage = () => {
  const { t } = useAuth();
  const [profile, setProfile] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFarmerData = async () => {
      try {
        const pRes = await authService.getProfile();
        if (pRes.success) setProfile(pRes);

        const hRes = await predictionService.getHistory();
        if (hRes.success) setHistory(hRes.history);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchFarmerData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Sprout size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">Farmer Management Profile</h2>
      </div>

      <div className="row g-4">
        {/* Profile Card */}
        <div className="col-lg-4">
          <div className="glass-panel p-4">
            <h5 className="fw-bold mb-3 text-white">Active Farm Info</h5>
            {profile && profile.farmerDetails ? (
              <div>
                <div className="mb-3">
                  <span className="text-secondary small d-block">District Area:</span>
                  <span className="text-white fw-bold">{profile.farmerDetails.district}</span>
                </div>
                <div className="mb-3">
                  <span className="text-secondary small d-block">Village Name:</span>
                  <span className="text-white fw-bold">{profile.farmerDetails.village || 'Gobichettipalayam'}</span>
                </div>
                <div className="mb-3">
                  <span className="text-secondary small d-block">Farm Size / Soil Type:</span>
                  <span className="text-white fw-bold">{profile.farmerDetails.farm_size} Acres ({profile.farmerDetails.soil_type})</span>
                </div>
                <div className="mb-3">
                  <span className="text-secondary small d-block">Water Channels:</span>
                  <span className="text-success fw-bold">{profile.farmerDetails.water_source}</span>
                </div>
                <div className="mb-0">
                  <span className="text-secondary small d-block">Current Crop Cultivation:</span>
                  <span className="text-white fw-bold">{profile.farmerDetails.current_crop || 'Turmeric'}</span>
                </div>
              </div>
            ) : (
              <div className="text-secondary small py-4">
                No active farm parameters linked. Go to Profile Settings to configure.
              </div>
            )}
          </div>
        </div>

        {/* History log */}
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">AI Predictions History Log</h5>
            {history.length > 0 ? (
              <div className="row g-3">
                {history.map(item => (
                  <div key={item.id} className="col-md-6">
                    <div className="glass-panel p-3 border-secondary border-opacity-10">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 className="text-white fw-bold mb-0">{item.crop_name}</h6>
                        <span className="badge bg-success bg-opacity-10 text-success">{item.confidence_score}% Match</span>
                      </div>
                      <div className="text-secondary small mb-2">Yield Forecast: <strong>{item.predicted_yield} Tons/ac</strong></div>
                      <div className="text-success fw-bold small">Est Profit: ₹{Number(item.estimated_profit).toLocaleString()}/ac</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-secondary py-5 small">
                <ClipboardList className="mb-2 text-secondary" size={36} />
                <div>No predictions records logged.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerPage;
