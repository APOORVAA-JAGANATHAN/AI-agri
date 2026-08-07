import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, MapPin, Droplet, Landmark, FileCheck, Save, ShieldAlert } from 'lucide-react';
import authService from '../services/authService';
import Loading from '../components/Loading';

const Profile = () => {
  const { user, t } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const districtsList = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 
    'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur', 
    'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 
    'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 
    'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 
    'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 
    'Viluppuram', 'Virudhunagar'
  ];

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await authService.getProfile();
        if (res.success) {
          setProfile(res);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchProfileData();
  }, []);

  const handleUserChange = (e) => {
    setProfile({
      ...profile,
      user: {
        ...profile.user,
        [e.target.name]: e.target.value
      }
    });
  };

  const handleFarmerChange = (e) => {
    setProfile({
      ...profile,
      farmerDetails: {
        ...profile.farmerDetails,
        [e.target.name]: e.target.value
      }
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    
    try {
      const res = await authService.updateProfile({
        name: profile.user.name,
        language: profile.user.language,
        farmerDetails: profile.farmerDetails
      });
      if (res.success) {
        setMessage('Profile configuration saved successfully.');
      } else {
        setError('Error saving profile.');
      }
    } catch (err) {
      setError('Network connection error.');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <h2 className="fw-bold text-white mb-4">{t('profile')} Configuration</h2>

      {message && (
        <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-2 px-3 mb-4 d-flex align-items-center gap-2" style={{ background: 'rgba(16,185,129,0.05)' }}>
          <FileCheck size={18} />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4 d-flex align-items-center gap-2" style={{ background: 'rgba(220,53,69,0.05)' }}>
          <ShieldAlert size={18} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSave}>
        {/* Core Account Info */}
        <div className="glass-panel p-4 mb-4">
          <h5 className="text-success fw-bold mb-3 d-flex align-items-center gap-2">
            <User size={18} />
            <span>Account Details</span>
          </h5>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label text-secondary small">Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.user ? profile.user.name : ''}
                onChange={handleUserChange}
                className="form-control glass-input shadow-none"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label text-secondary small">Email Address (Read-Only)</label>
              <input
                type="email"
                disabled
                value={profile.user ? profile.user.email : ''}
                className="form-control glass-input shadow-none opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Farmer Specific Configuration */}
        {profile.user && profile.user.role === 'Farmer' && profile.farmerDetails && (
          <div className="glass-panel p-4 mb-4">
            <h5 className="text-success fw-bold mb-3 d-flex align-items-center gap-2">
              <MapPin size={18} />
              <span>Farm Land Configuration</span>
            </h5>
            
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label text-secondary small">District</label>
                <select
                  name="district"
                  value={profile.farmerDetails.district}
                  onChange={handleFarmerChange}
                  className="form-select glass-input shadow-none"
                >
                  {districtsList.map(d => (
                    <option key={d} value={d} className="bg-dark text-white">{d}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label text-secondary small">Village Name</label>
                <input
                  type="text"
                  name="village"
                  value={profile.farmerDetails.village || ''}
                  onChange={handleFarmerChange}
                  className="form-control glass-input shadow-none"
                />
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label text-secondary small">Farm Size (Acres)</label>
                <input
                  type="number"
                  step="0.1"
                  name="farm_size"
                  value={profile.farmerDetails.farm_size || ''}
                  onChange={handleFarmerChange}
                  className="form-control glass-input shadow-none"
                />
              </div>
              <div className="col-md-4">
                <label className="form-label text-secondary small">Water Source</label>
                <select
                  name="water_source"
                  value={profile.farmerDetails.water_source || ''}
                  onChange={handleFarmerChange}
                  className="form-select glass-input shadow-none"
                >
                  <option value="Open Well" className="bg-dark text-white">Open Well</option>
                  <option value="Borewell" className="bg-dark text-white">Borewell</option>
                  <option value="Canal Irrigation" className="bg-dark text-white">Canal Irrigation</option>
                  <option value="Rainfed" className="bg-dark text-white">Rainfed</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label text-secondary small">Soil Type</label>
                <select
                  name="soil_type"
                  value={profile.farmerDetails.soil_type || ''}
                  onChange={handleFarmerChange}
                  className="form-select glass-input shadow-none"
                >
                  <option value="Red soil" className="bg-dark text-white">Red Soil</option>
                  <option value="Black soil" className="bg-dark text-white">Black Soil</option>
                  <option value="Alluvial soil" className="bg-dark text-white">Alluvial Soil</option>
                  <option value="Clayey loam" className="bg-dark text-white">Clayey Loam</option>
                </select>
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label text-secondary small">Current Crop</label>
                <input
                  type="text"
                  name="current_crop"
                  value={profile.farmerDetails.current_crop || ''}
                  onChange={handleFarmerChange}
                  className="form-control glass-input shadow-none"
                  placeholder="Turmeric"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label text-secondary small">Previous Crop</label>
                <input
                  type="text"
                  name="previous_crop"
                  value={profile.farmerDetails.previous_crop || ''}
                  onChange={handleFarmerChange}
                  className="form-control glass-input shadow-none"
                  placeholder="Paddy"
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary small">Experience (Years)</label>
              <input
                type="number"
                name="experience"
                value={profile.farmerDetails.experience || ''}
                onChange={handleFarmerChange}
                className="form-control glass-input shadow-none"
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label text-secondary small d-flex align-items-center gap-1">
                <Landmark size={14} />
                <span>Bank Details (Account Number, IFSC, Branch)</span>
              </label>
              <textarea
                name="bank_details"
                value={profile.farmerDetails.bank_details || ''}
                onChange={handleFarmerChange}
                rows="2"
                className="form-control glass-input shadow-none"
                placeholder="State Bank of India - A/C: 12345678901 - IFSC: SBIN0001234"
              ></textarea>
            </div>

            <div className="mb-0">
              <label className="form-label text-secondary small">Active Crop Insurance Cover</label>
              <input
                type="text"
                name="insurance"
                value={profile.farmerDetails.insurance || ''}
                onChange={handleFarmerChange}
                className="form-control glass-input shadow-none"
                placeholder="SBI General Insurance - Policy: SUG-998822"
              />
            </div>
          </div>
        )}

        <button type="submit" className="btn btn-glass w-100 py-3 d-flex align-items-center justify-content-center gap-2">
          <Save size={18} />
          <span>{t('save')}</span>
        </button>

      </form>
    </div>
  );
};

export default Profile;
