import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ShieldAlert, Key } from 'lucide-react';
import authService from '../services/authService';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authService.login(email, password);
      if (res.success) {
        if (res.user.role === 'Admin') {
          login(res.token, res.user);
          navigate('/admin');
        } else {
          setError('Access Denied. This portal is restricted to Platform Administrators only.');
        }
      } else {
        setError(res.message || 'Login failed. Please check admin credentials.');
      }
    } catch (err) {
      setError('Network error connecting to authentication server.');
    }
    setLoading(false);
  };

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="glass-panel p-5 w-100 shadow-lg border-danger border-opacity-20 animate-fade-in" style={{ maxWidth: '450px', background: 'rgba(10, 10, 12, 0.7)' }}>
        
        <div className="text-center mb-4">
          <Key size={40} className="text-danger mb-2" />
          <h3 className="fw-bold text-white mb-1">Admin Portal Secure Login</h3>
          <p className="text-secondary small">Unauthorized access is strictly monitored.</p>
        </div>

        {error && (
          <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4 d-flex align-items-center gap-2" style={{ background: 'rgba(220,53,69,0.05)', fontSize: '13px' }}>
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleAdminSubmit}>
          <div className="mb-3">
            <label className="form-label text-secondary small fw-semibold">Admin Username/Email</label>
            <div className="input-group">
              <span className="input-group-text glass-input border-end-0 rounded-end-0 py-2 d-flex align-items-center justify-content-center" style={{ width: '45px', background: 'rgba(0,0,0,0.1)' }}>
                <Mail size={16} className="text-secondary" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control glass-input rounded-start-0 border-start-0 shadow-none font-monospace text-danger"
                placeholder="admin@smartagri.tn.gov.in"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-secondary small fw-semibold">Secure Key Password</label>
            <div className="input-group">
              <span className="input-group-text glass-input border-end-0 rounded-end-0 py-2 d-flex align-items-center justify-content-center" style={{ width: '45px', background: 'rgba(0,0,0,0.1)' }}>
                <Lock size={16} className="text-secondary" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control glass-input rounded-start-0 border-start-0 shadow-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-outline-danger w-100 py-3 d-flex align-items-center justify-content-center gap-2 border-opacity-50"
            style={{ fontFamily: 'Outfit' }}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              'Verify & Access Portal'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
