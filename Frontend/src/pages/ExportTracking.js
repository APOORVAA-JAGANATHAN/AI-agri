import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Globe, Plane, Award, FileText, CheckCircle2, Truck, Box, Navigation, Search, HelpCircle } from 'lucide-react';
import api from '../services/api';

const ExportTracking = () => {
  const { language } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    productName: '',
    quantity: '',
    qualityDetails: '',
    destinationCountry: '',
    customerDetails: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [trackingIdInput, setTrackingIdInput] = useState('');
  const [activeTracking, setActiveTracking] = useState(null);
  const [orderResult, setOrderResult] = useState(null);

  // Auto-fill button helper for quick demonstrations
  const handleAutoFill = () => {
    setFormData({
      productName: 'Moringa Powder (Premium Leaf)',
      quantity: '8.5',
      qualityDetails: 'Grade A USDA Organic certified, 120 mesh count',
      destinationCountry: 'Singapore',
      customerDetails: 'Apex Health Foods Ltd, Geylang Road'
    });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: Submit Form to AI Export Assistant
  const handleAnalyzeExport = (e) => {
    e.preventDefault();
    if (!formData.productName || !formData.quantity || !formData.destinationCountry) {
      alert('Please fill out the crop name, quantity, and destination country.');
      return;
    }
    setLoading(true);
    // Simulate thinking delay for AI Advisor
    setTimeout(() => {
      setStep(2);
      setLoading(false);
    }, 1200);
  };

  // Step 2: Create Parcel & Dispath (Insert in DB)
  const handleCreateParcel = async () => {
    setLoading(true);
    try {
      const res = await api.post('/exports/orders', formData);
      if (res.success) {
        setOrderResult(res);
        setStep(3);
      }
    } catch (err) {
      console.error(err);
      alert('Error creating export order.');
    }
    setLoading(false);
  };

  // Step 4: Live tracking search panel
  const handleTrackSearch = async (e) => {
    e.preventDefault();
    if (!trackingIdInput) return;
    setLoading(true);
    try {
      const res = await api.get(`/exports/tracking/${trackingIdInput.trim()}`);
      if (res.success) {
        setActiveTracking(res.tracking);
      } else {
        alert('Tracking ID not found.');
      }
    } catch (err) {
      console.error(err);
      alert('Tracking ID not found. Try TRK-982103-TN.');
    }
    setLoading(false);
  };

  // Preset search clicker
  const quickSearch = async (tid) => {
    setTrackingIdInput(tid);
    setLoading(true);
    try {
      const res = await api.get(`/exports/tracking/${tid}`);
      if (res.success) {
        setActiveTracking(res.tracking);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Globe size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">AI Export & Logistics Portal</h2>
      </div>

      <div className="row g-4">
        
        {/* Left Side: Step-by-Step Export Dispatch Wizard */}
        <div className="col-lg-7">
          <div className="glass-panel p-4 h-100 border-success border-opacity-15">
            
            {/* Steps indicator bar */}
            <div className="d-flex justify-content-between mb-4 position-relative px-2">
              <div className="position-absolute start-0 end-0 top-50 translate-y-middle bg-secondary bg-opacity-20" style={{ height: '2px', zIndex: 0 }}></div>
              {[1, 2, 3].map(s => (
                <div 
                  key={s} 
                  className={`rounded-circle d-flex align-items-center justify-content-center fw-bold z-1 ${step >= s ? 'bg-success text-white' : 'bg-dark text-secondary border border-secondary border-opacity-20'}`}
                  style={{ width: '32px', height: '32px', fontSize: '14px' }}
                >
                  {s}
                </div>
              ))}
            </div>

            {/* Step 1: Input Form */}
            {step === 1 && (
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold text-white mb-0">Step 1: Declare Export Consignment</h5>
                  <button type="button" onClick={handleAutoFill} className="btn btn-outline-success btn-xs py-1 px-2 rounded-3 text-uppercase font-monospace" style={{ fontSize: '10px' }}>
                    Demo Auto-Fill
                  </button>
                </div>
                <form onSubmit={handleAnalyzeExport}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="text-secondary small d-block mb-1">Product Name</label>
                      <input 
                        type="text" 
                        name="productName" 
                        className="form-control bg-dark bg-opacity-35 text-white border-secondary border-opacity-15"
                        placeholder="e.g. Moringa Powder" 
                        value={formData.productName} 
                        onChange={handleInputChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="text-secondary small d-block mb-1">Quantity (Metric Tons)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        name="quantity" 
                        className="form-control bg-dark bg-opacity-35 text-white border-secondary border-opacity-15"
                        placeholder="e.g. 10" 
                        value={formData.quantity} 
                        onChange={handleInputChange} 
                        required 
                      />
                    </div>
                    <div className="col-12">
                      <label className="text-secondary small d-block mb-1">Consignment Quality Specification</label>
                      <textarea 
                        name="qualityDetails" 
                        rows="2" 
                        className="form-control bg-dark bg-opacity-35 text-white border-secondary border-opacity-15"
                        placeholder="e.g. Grade A Premium, USDA Organic certified..." 
                        value={formData.qualityDetails} 
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="text-secondary small d-block mb-1">Destination Country</label>
                      <input 
                        type="text" 
                        name="destinationCountry" 
                        className="form-control bg-dark bg-opacity-35 text-white border-secondary border-opacity-15"
                        placeholder="e.g. Singapore" 
                        value={formData.destinationCountry} 
                        onChange={handleInputChange} 
                        required 
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="text-secondary small d-block mb-1">Customer / Buyer Details</label>
                      <input 
                        type="text" 
                        name="customerDetails" 
                        className="form-control bg-dark bg-opacity-35 text-white border-secondary border-opacity-15"
                        placeholder="e.g. Apex Health Foods" 
                        value={formData.customerDetails} 
                        onChange={handleInputChange} 
                        required 
                      />
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn btn-success w-100 py-2 d-flex align-items-center justify-content-center gap-2">
                        {loading ? 'Analyzing with AI...' : 'Analyze Export & Get AI Advice'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {/* Step 2: AI advisor suggestions */}
            {step === 2 && (
              <div>
                <h5 className="fw-bold text-white mb-3">Step 2: AI Export & Logistics Analysis</h5>
                
                <div className="p-3 mb-4 rounded-4 bg-success bg-opacity-10 border border-success border-opacity-15">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <Award size={18} className="text-success" />
                    <span className="text-success fw-bold text-uppercase" style={{ fontSize: '12px' }}>AI Export Assistant Recommendation</span>
                  </div>
                  <div className="text-secondary small">
                    <div className="d-flex justify-content-between mb-1">
                      <span>Global Market Demand:</span>
                      <strong className="text-white">High (Singapore, Malaysia, UAE)</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                      <span>Estimated Profit:</span>
                      <strong className="text-success">₹3,400 per Ton</strong>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>Required Paperwork:</span>
                      <strong className="text-white text-end" style={{ fontSize: '11px' }}>Phytosanitary Cert, Certificate of Origin</strong>
                    </div>
                  </div>
                </div>

                <div className="p-3 mb-4 rounded-4 bg-info bg-opacity-10 border border-info border-opacity-15">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <Truck size={18} className="text-info" />
                    <span className="text-info fw-bold text-uppercase" style={{ fontSize: '12px' }}>AI Logistics Assistant Route</span>
                  </div>
                  <div className="text-secondary small">
                    <div className="d-flex justify-content-between mb-1">
                      <span>Transport Channel:</span>
                      <strong className="text-white">Ocean Container Freight</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                      <span>Dispatched Route:</span>
                      <strong className="text-white text-end" style={{ fontSize: '11px' }}>Thoothukudi Port to Port of Singapore</strong>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>Est Shipping Cost:</span>
                      <strong className="text-white">₹42,000</strong>
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <button onClick={() => setStep(1)} className="btn btn-glass w-50">Back</button>
                  <button onClick={handleCreateParcel} className="btn btn-success w-50">
                    {loading ? 'Creating receipt...' : 'Confirm & Generate Invoice'}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Receipt generated */}
            {step === 3 && orderResult && (
              <div className="text-center py-4">
                <CheckCircle2 size={56} className="text-success mb-3" />
                <h4 className="fw-bold text-white mb-1">Export Consignment Dispatched!</h4>
                <p className="text-secondary small mb-4">Consignment has been registered with local transport partners.</p>

                <div className="p-3 rounded-4 bg-dark bg-opacity-35 text-start font-monospace mb-4" style={{ fontSize: '12px' }}>
                  <div className="d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2 mb-2">
                    <span className="text-secondary">Export Order ID:</span>
                    <span className="text-white fw-bold">#{orderResult.orderId}</span>
                  </div>
                  <div className="d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2 mb-2">
                    <span className="text-secondary">Tracking ID:</span>
                    <span className="text-success fw-bold">{orderResult.trackingId}</span>
                  </div>
                  <div className="d-flex justify-content-between border-bottom border-secondary border-opacity-10 pb-2 mb-2">
                    <span className="text-secondary">Consignment Weight:</span>
                    <span className="text-white">{formData.quantity} Tons</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-secondary">Destination country:</span>
                    <span className="text-white">{formData.destinationCountry}</span>
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <button 
                    onClick={() => {
                      setStep(1);
                      setFormData({ productName: '', quantity: '', qualityDetails: '', destinationCountry: '', customerDetails: '' });
                    }} 
                    className="btn btn-glass w-50"
                  >
                    Ship New Parcel
                  </button>
                  <button 
                    onClick={() => {
                      quickSearch(orderResult.trackingId);
                    }} 
                    className="btn btn-success w-50"
                  >
                    Track Shipment
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Side: Product Tracking System */}
        <div className="col-lg-5">
          <div className="glass-panel p-4 h-100 border-success border-opacity-15">
            <h5 className="fw-bold text-white mb-3">Product Tracking System</h5>
            
            <form onSubmit={handleTrackSearch} className="d-flex gap-2 mb-4">
              <input 
                type="text" 
                className="form-control bg-dark bg-opacity-35 text-white border-secondary border-opacity-15 font-monospace"
                placeholder="Enter Tracking ID (e.g. TRK-982103-TN)" 
                value={trackingIdInput} 
                onChange={(e) => setTrackingIdInput(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-success p-2 d-flex align-items-center justify-content-center">
                <Search size={18} />
              </button>
            </form>

            {!activeTracking ? (
              <div className="text-center py-5">
                <Box size={44} className="text-secondary text-opacity-30 mb-2" />
                <p className="text-secondary small">Enter a Tracking ID or click a demo order below:</p>
                <div className="d-flex flex-column gap-2 mt-3">
                  <button onClick={() => quickSearch('TRK-982103-TN')} className="btn btn-glass btn-sm font-monospace" style={{ fontSize: '11px' }}>
                    Track Preset: TRK-982103-TN
                  </button>
                  <button onClick={() => quickSearch('TRK-481923-TN')} className="btn btn-glass btn-sm font-monospace" style={{ fontSize: '11px' }}>
                    Track Preset: TRK-481923-TN
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="d-flex align-items-center justify-content-between mb-4 border-bottom border-secondary border-opacity-10 pb-3">
                  <div>
                    <span className="text-secondary small d-block">Tracking ID</span>
                    <strong className="text-white font-monospace">{activeTracking.tracking_id}</strong>
                  </div>
                  <div className="text-end">
                    <span className="text-secondary small d-block">Est. Arrival Date</span>
                    <strong className="text-success small">{activeTracking.estimated_delivery}</strong>
                  </div>
                </div>

                {/* Vertical delivery tracking steps */}
                <div className="position-relative ps-4" style={{ borderLeft: '2px solid rgba(16,185,129,0.1)' }}>
                  {[
                    { title: 'Order Confirmed', desc: 'Consignment booked by farmer', statusKey: 'Order confirmed' },
                    { title: 'Product Packed', desc: 'SGS Quality verification complete', statusKey: 'Packed' },
                    { title: 'In Transportation', desc: 'Sailing via Tuticorin Port terminal', statusKey: 'In transportation' },
                    { title: 'Customs Clearance', desc: 'Cleared destination customs depot', statusKey: 'Customs clearance' },
                    { title: 'Delivered', desc: 'Received at customer warehouse', statusKey: 'Delivered' }
                  ].map((s, idx) => {
                    const isCompleted = idx <= ['Order confirmed', 'Packed', 'In transportation', 'Customs clearance', 'Delivered'].indexOf(activeTracking.status);
                    return (
                      <div key={idx} className="mb-4 position-relative">
                        <div className={`position-absolute rounded-circle d-flex align-items-center justify-content-center`} style={{ width: '16px', height: '16px', left: '-33px', top: '4px', background: isCompleted ? '#10b981' : '#1e293b' }}>
                          {isCompleted && <CheckCircle2 size={10} className="text-white" />}
                        </div>
                        <div>
                          <h6 className={`fw-bold mb-0 ${isCompleted ? 'text-white' : 'text-secondary'}`} style={{ fontSize: '13px' }}>{s.title}</h6>
                          <span className="text-secondary small d-block" style={{ fontSize: '11px' }}>{s.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-3 rounded-4 bg-dark bg-opacity-35 mt-4" style={{ fontSize: '12px' }}>
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-secondary">Current Location:</span>
                    <span className="text-white fw-bold">{activeTracking.location}</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-secondary">Product:</span>
                    <span className="text-white">{activeTracking.product_name}</span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default ExportTracking;
