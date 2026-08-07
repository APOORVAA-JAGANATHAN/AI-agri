import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, ShieldAlert, Award, FileText, CheckCircle, Mail, MapPin, Send } from 'lucide-react';

export const AboutPage = () => {
  const { t } = useAuth();
  return (
    <div className="container py-4">
      <div className="glass-panel p-5 text-center floating-scene border-success border-opacity-20 mb-5">
        <h2 className="display-5 fw-extrabold text-white mb-3" style={{ fontFamily: 'Outfit' }}>Transforming Tamil Nadu Agriculture</h2>
        <p className="lead text-secondary mx-auto mb-0" style={{ maxWidth: '700px' }}>
          Our mission is to empower farmers across Tamil Nadu with state-of-the-art artificial intelligence models, real-time market integrations, local soil testing advisors, and multilingual speech assistance.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="glass-panel p-4 h-100">
            <h4 className="text-white fw-bold mb-3">Our Core Objectives</h4>
            <p className="text-secondary small">
              1. Bypassing middleman blocks in the supply chain by connecting farmers directly with bulk trade buyers.
            </p>
            <p className="text-secondary small">
              2. Promoting sustainable organic conversion under the TN Organic Farming Promotion Scheme.
            </p>
            <p className="text-secondary small">
              3. Mitigating crop disease outbreaks by providing instant diagnostic advice from leaf photos.
            </p>
          </div>
        </div>

        <div className="col-md-6">
          <div className="glass-panel p-4 h-100">
            <h4 className="text-white fw-bold mb-3">Research & Development Partners</h4>
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="p-2 rounded-3 bg-success bg-opacity-10 text-success fw-bold font-monospace">TNAU</div>
              <div>
                <h6 className="text-white mb-0 font-semibold">Tamil Nadu Agricultural University</h6>
                <small className="text-secondary">Providing validation for NPK and pest remedy databases.</small>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="p-2 rounded-3 bg-success bg-opacity-10 text-success fw-bold font-monospace">MET</div>
              <div>
                <h6 className="text-white mb-0 font-semibold">India Meteorological Department (Chennai)</h6>
                <small className="text-secondary">Providing live weather alerts and rain indices.</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ServicesPage = () => {
  const { t } = useAuth();
  return (
    <div className="container py-4">
      <h2 className="fw-bold text-white mb-4">Our AI Agricultural Services</h2>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="glass-panel p-4 h-100 glass-panel-hover">
            <h5 className="text-success fw-bold font-semibold mb-2">Crop Recommendation AI</h5>
            <p className="text-secondary small">Find the most lucrative and compatible crop for your soil (NPK) and seasonal weather.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-panel p-4 h-100 glass-panel-hover">
            <h5 className="text-success fw-bold font-semibold mb-2">Leaf Disease Scanner</h5>
            <p className="text-secondary small">Upload photos of infected crop leaves and get chemical or organic diagnostic cures.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-panel p-4 h-100 glass-panel-hover">
            <h5 className="text-success fw-bold font-semibold mb-2">Market Price Forecast</h5>
            <p className="text-secondary small">Predict mandi prices for tomorrow to select optimal harvesting times.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PricingPage = () => {
  return (
    <div className="container py-4">
      <h2 className="fw-bold text-white mb-4 text-center">Farming Platform Membership Plans</h2>
      <p className="text-secondary text-center mb-5 small">No hidden fees. Designed to help smallholder farmers and agricultural cooperatives.</p>
      
      <div className="row g-4 justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="glass-panel p-4 text-center h-100 d-flex flex-column border-success border-opacity-10">
            <h5 className="text-secondary text-uppercase font-monospace mb-2" style={{ fontSize: '12px' }}>Farmer Plan</h5>
            <h3 className="fw-bold text-success mb-3">₹0 / Free</h3>
            <p className="text-secondary small mb-4">Free forever for individual Tamil Nadu farmers. Access soil testing, disease scanning and weather forecasts.</p>
            <button className="btn btn-glass-secondary mt-auto w-100">Activate Account</button>
          </div>
        </div>

        <div className="col-md-5 col-lg-4">
          <div className="glass-panel p-4 text-center h-100 d-flex flex-column" style={{ border: '2px solid var(--accent-color)' }}>
            <span className="badge bg-success mb-2 mx-auto">Commercial Plan</span>
            <h5 className="text-secondary text-uppercase font-monospace mb-2" style={{ fontSize: '12px' }}>FPO & Exporter Plan</h5>
            <h3 className="fw-bold text-success mb-3">₹1,200 / Month</h3>
            <p className="text-secondary small mb-4">For wholesale traders, brokers, FPOs and cold storages. Access bulk ordering, contract negotiation, and shipping logs.</p>
            <button className="btn btn-glass mt-auto w-100">Start Free Trial</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const handleContact = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container py-4" style={{ maxWidth: '650px' }}>
      <h2 className="fw-bold text-white mb-4">Contact Agriculture Officers</h2>
      
      {submitted ? (
        <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-3 px-3 d-flex align-items-center gap-2">
          <CheckCircle size={18} />
          <span>Message Submitted! State agriculture coordinators will contact you via phone or email shortly.</span>
        </div>
      ) : (
        <div className="glass-panel p-4">
          <form onSubmit={handleContact}>
            <div className="mb-3">
              <label className="form-label text-secondary small">Your Name</label>
              <input type="text" required className="form-control glass-input shadow-none" placeholder="Ramasamy" />
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary small">Email Address</label>
              <input type="email" required className="form-control glass-input shadow-none" placeholder="ramasamy@farm.com" />
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary small">Message / Inquiry</label>
              <textarea required rows="4" className="form-control glass-input shadow-none" placeholder="Inquire about subsidy limits..."></textarea>
            </div>

            <button type="submit" className="btn btn-glass w-100 py-3 d-flex align-items-center justify-content-center gap-2">
              <Send size={16} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
