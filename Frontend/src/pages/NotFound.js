import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bot, Home } from 'lucide-react';

const NotFound = () => {
  const { t } = useAuth();
  
  return (
    <div className="container py-5 d-flex flex-column align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="glass-panel p-5 text-center shadow-lg" style={{ maxWidth: '480px', border: '1px solid rgba(16,185,129,0.2)' }}>
        <Bot size={72} className="text-success mb-3 mx-auto animate-pulse" />
        <h1 className="fw-bold text-white mb-2" style={{ fontFamily: 'Outfit' }}>404</h1>
        <h4 className="text-white fw-bold mb-3">Page Not Found</h4>
        <p className="text-secondary small mb-4 px-3">
          The requested farming dashboard URL does not exist or has been relocated by agricultural officers.
        </p>
        <Link to="/" className="btn btn-glass d-flex align-items-center justify-content-center gap-2 mx-auto" style={{ width: 'fit-content' }}>
          <Home size={18} />
          <span>Go back {t('home')}</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
