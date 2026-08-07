import React from 'react';
import { useAuth } from '../context/AuthContext';

const Footer = () => {
  const { t } = useAuth();
  
  return (
    <footer className="glass-panel mt-auto py-4 border-0 border-top rounded-0">
      <div className="container text-center">
        <p className="mb-1 fw-semibold text-secondary">
          © {new Date().getFullYear()} {t('title')} — {t('tagline')}
        </p>
        <p className="text-secondary small mb-0">
          Developed for Tamil Nadu State Agriculture & Farmers Welfare Department. Investor Ready Demo V1.0.0.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
