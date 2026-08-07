import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ShieldAlert, LogIn } from 'lucide-react';
import authService from '../services/authService';

const Login = () => {
  const { user, token, login, t } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPassword = String(password || '').trim();

    try {
      const res = await authService.login(cleanEmail, cleanPassword);
      if (res.success) {
        login(res.token, res.user);
        if (res.user && res.user.role === 'Admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(res.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('Network error connecting to authentication server.');
    }
    setLoading(false);
  };

  return (
    <div className="container py-5 d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="glass-panel p-5 w-100 shadow-lg" style={{ maxWidth: '450px', border: '1px solid rgba(16,185,129,0.2)' }}>
        
        <div className="text-center mb-4">
          <div className="glow-dot mb-2" style={{ width: '12px', height: '12px' }}></div>
          <h2 className="fw-bold text-white mb-1">{t('login')}</h2>
          <p className="text-secondary small">Access the AI Powered Agriculture Platform</p>
        </div>

        {error && (
          <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4 d-flex align-items-center gap-2" style={{ background: 'rgba(220,53,69,0.05)', fontSize: '14px' }}>
            <ShieldAlert size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email field */}
          <div className="mb-3">
            <label className="form-label text-secondary small fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text glass-input border-end-0 rounded-end-0 py-2 d-flex align-items-center justify-content-center" style={{ width: '45px', background: 'rgba(0,0,0,0.1)' }}>
                <Mail size={16} className="text-secondary" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control glass-input rounded-start-0 border-start-0 shadow-none text-white"
                placeholder="ramasamy@farm.com"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="mb-4">
            <div className="d-flex justify-content-between">
              <label className="form-label text-secondary small fw-semibold">Password</label>
            </div>
            <div className="input-group">
              <span className="input-group-text glass-input border-end-0 rounded-end-0 py-2 d-flex align-items-center justify-content-center" style={{ width: '45px', background: 'rgba(0,0,0,0.1)' }}>
                <Lock size={16} className="text-secondary" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control glass-input rounded-start-0 border-start-0 shadow-none text-white"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-glass w-100 py-3 d-flex align-items-center justify-content-center gap-2 font-semibold text-white"
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            ) : (
              <>
                <LogIn size={18} />
                <span>{t('login')}</span>
              </>
            )}
          </button>
        </form>

        <div className="text-center mt-4 border-top border-secondary border-opacity-10 pt-3">
          <p className="text-secondary small mb-0">
            Don't have an account?{' '}
            <Link to="/register" className="text-success text-decoration-none fw-semibold">
              Create Profile
            </Link>
          </p>
        </div>

        {/* Demo Credentials Alert Helper */}
        <div className="mt-4 p-3 glass-panel border-success border-opacity-10 text-success" style={{ background: 'rgba(16,185,129,0.02)', fontSize: '11px' }}>
          <div className="fw-bold mb-1">Demo Credentials:</div>
          <div>Farmer: <code>ramasamy@farm.com</code> / pass: <code>password123</code></div>
          <div>Officer: <code>muthu@agriculture.tn.gov.in</code> / pass: <code>password123</code></div>
          <div>Admin: <code>admin@smartagri.tn.gov.in</code> / pass: <code>admin123</code></div>
        </div>

      </div>
    </div>
  );
};

export default Login;
