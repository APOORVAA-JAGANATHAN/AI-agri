import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Landmark, ShieldCheck, MapPin } from 'lucide-react';
import authService from '../services/authService';

const Register = () => {
  const { user, token, login, t } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Farmer',
    district: 'Coimbatore',
    village: '',
    farm_size: '',
    water_source: 'Open Well',
    soil_type: 'Red soil',
    experience: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token || user) {
      if (user && user.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, token, navigate]);

  const districtsList = [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 
    'Dindigul', 'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanyakumari', 'Karur', 
    'Krishnagiri', 'Madurai', 'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 
    'Perambalur', 'Pudukkottai', 'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 
    'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi', 'Tiruchirappalli', 'Tirunelveli', 
    'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai', 'Tiruvarur', 'Vellore', 
    'Viluppuram', 'Virudhunagar'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authService.register(formData);
      if (res.success) {
        login(res.token, res.user);
        if (res.user && res.user.role === 'Admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(res.message || 'Registration failed.');
      }
    } catch (err) {
      setError('Network error connecting to registration server.');
    }
    setLoading(false);
  };

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="glass-panel p-5 w-100 shadow-lg" style={{ maxWidth: '550px', border: '1px solid rgba(16,185,129,0.2)' }}>
        
        <div className="text-center mb-4">
          <div className="glow-dot mb-2" style={{ width: '12px', height: '12px' }}></div>
          <h2 className="fw-bold text-white mb-1">{t('register')}</h2>
          <p className="text-secondary small">Create your agricultural platform profile</p>
        </div>

        {error && (
          <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4" style={{ background: 'rgba(220,53,69,0.05)', fontSize: '14px' }}>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          <div className="row g-3 mb-3">
            {/* Full Name */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">Full Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="form-control glass-input shadow-none text-white"
                placeholder="Ramasamy"
              />
            </div>
            
            {/* Email Address */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">Email Address</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="form-control glass-input shadow-none text-white"
                placeholder="ramasamy@farm.com"
              />
            </div>
          </div>

          <div className="row g-3 mb-3">
            {/* Password */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="form-control glass-input shadow-none text-white"
                placeholder="••••••••"
              />
            </div>

            {/* Portal Role */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">User Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="form-select glass-input shadow-none text-white bg-dark"
              >
                <option value="Farmer">Farmer (விவசாயி)</option>
                <option value="Expert">Agriculture Expert (விவசாய வல்லுநர்)</option>
                <option value="Trader">Agricultural Trader (வியாபாரி)</option>
                <option value="Admin">System Administrator</option>
              </select>
            </div>
          </div>

          <div className="row g-3 mb-3">
            {/* District */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">District</label>
              <select
                name="district"
                value={formData.district}
                onChange={handleChange}
                className="form-select glass-input shadow-none text-white bg-dark"
              >
                {districtsList.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Farm Size */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">Farm Size (Acres)</label>
              <input
                type="number"
                step="0.1"
                name="farm_size"
                value={formData.farm_size}
                onChange={handleChange}
                className="form-control glass-input shadow-none text-white"
                placeholder="e.g. 3.5"
              />
            </div>
          </div>

          <div className="row g-3 mb-4">
            {/* Soil Type */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">Soil Type</label>
              <select
                name="soil_type"
                value={formData.soil_type}
                onChange={handleChange}
                className="form-select glass-input shadow-none text-white bg-dark"
              >
                <option value="Red soil">Red soil (செம்மண்)</option>
                <option value="Black soil">Black soil (கரிசல் மண்)</option>
                <option value="Alluvial soil">Alluvial soil (வண்டல் மண்)</option>
                <option value="Clay soil">Clay soil (களிமண்)</option>
              </select>
            </div>

            {/* Water Source */}
            <div className="col-md-6">
              <label className="form-label text-secondary small fw-semibold">Primary Water Source</label>
              <select
                name="water_source"
                value={formData.water_source}
                onChange={handleChange}
                className="form-select glass-input shadow-none text-white bg-dark"
              >
                <option value="Open Well">Open Well (திறந்த வெளி கிணறு)</option>
                <option value="Borewell">Borewell (ஆழ்துளை கிணறு)</option>
                <option value="Canal">Canal Irrigation (வாய்க்கால்)</option>
                <option value="Rainfed">Rainfed (மழைநீரை நம்பியது)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-glass w-100 py-3 font-semibold text-white"
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              <span>Create Agricultural Account</span>
            )}
          </button>
        </form>

        <div className="text-center mt-4 border-top border-secondary border-opacity-10 pt-3">
          <p className="text-secondary small mb-0">
            Already have an account?{' '}
            <Link to="/login" className="text-success text-decoration-none fw-semibold">
              Sign In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
