import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Truck, Navigation, CheckCircle, ShieldAlert } from 'lucide-react';
import predictionService from '../services/predictionService';
import Loading from '../components/Loading';

const Transportation = () => {
  const { t } = useAuth();
  
  const [transports, setTransports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingSuccess, setBookingSuccess] = useState('');
  const [distance, setDistance] = useState('');
  const [selectedTransport, setSelectedTransport] = useState(null);

  useEffect(() => {
    const fetchTransports = async () => {
      try {
        const res = await predictionService.getTransport();
        if (res.success) {
          setTransports(res.transport);
          if (res.transport.length > 0) setSelectedTransport(res.transport[0]);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchTransports();
  }, []);

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedTransport) return;
    const cost = Number(distance) * selectedTransport.cost_per_km;
    setBookingSuccess(
      `Booking Confirmed! Provider ${selectedTransport.provider_name} has allocated a ${selectedTransport.vehicle_type} for your route. Estimated Cost: ₹${cost.toLocaleString()}. Live tracking link sent via SMS.`
    );
    setDistance('');
  };

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Truck size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">Agricultural Logistics & Transport Booking</h2>
      </div>

      {bookingSuccess && (
        <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-3 px-3 mb-4 d-flex align-items-center gap-2">
          <CheckCircle size={18} />
          <span>{bookingSuccess}</span>
        </div>
      )}

      <div className="row g-4">
        {/* Vehicles list */}
        <div className="col-lg-7">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Available Logistics Vehicles</h5>
            <div className="row g-3">
              {transports.map(tr => (
                <div 
                  key={tr.id} 
                  onClick={() => setSelectedTransport(tr)}
                  className={`glass-panel p-3 border-secondary border-opacity-10 d-flex justify-content-between align-items-center cursor-pointer glass-panel-hover ${selectedTransport && selectedTransport.id === tr.id ? 'border-success bg-success bg-opacity-5' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-2 rounded-3 bg-success bg-opacity-10 text-success">
                      <Truck size={24} />
                    </div>
                    <div>
                      <h6 className="text-white fw-bold mb-0">{tr.provider_name}</h6>
                      <small className="text-secondary">{tr.vehicle_type} ({tr.capacity} Tons capacity)</small>
                    </div>
                  </div>
                  <div className="text-end">
                    <span className="text-success fw-bold d-block">₹{tr.cost_per_km}/km</span>
                    <span className={`badge ${tr.live_status === 'Available' ? 'bg-success' : 'bg-warning'} bg-opacity-10`} style={{ fontSize: '9px', color: tr.live_status === 'Available' ? '#10b981' : '#f59e0b' }}>
                      {tr.live_status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Route Booking Calculator Form */}
        <div className="col-lg-5">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Logistics Booking Calculator</h5>
            
            {selectedTransport ? (
              <form onSubmit={handleBook}>
                <div className="p-3 mb-4 rounded-4 bg-dark bg-opacity-35" style={{ border: '1px solid var(--panel-border)' }}>
                  <div className="text-secondary small">Selected Provider:</div>
                  <div className="text-white fw-bold fs-6">{selectedTransport.provider_name}</div>
                  <div className="text-secondary small mt-1">Vehicle Type:</div>
                  <div className="text-white small">{selectedTransport.vehicle_type}</div>
                  <div className="text-secondary small mt-1">Contact:</div>
                  <div className="text-success small fw-semibold">{selectedTransport.contact_info}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label text-secondary small">Estimated Route Distance (km)</label>
                  <input
                    type="number"
                    required
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    className="form-control glass-input shadow-none"
                    placeholder="e.g. 120"
                  />
                </div>

                <div className="mb-4 p-3 rounded-4 bg-dark bg-opacity-20 d-flex justify-content-between align-items-center" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="text-secondary small">Calculated Cost:</span>
                  <span className="text-success fw-bold fs-5">
                    ₹{distance ? (Number(distance) * selectedTransport.cost_per_km).toLocaleString() : '0'}
                  </span>
                </div>

                <button type="submit" className="btn btn-glass w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                  <Navigation size={18} />
                  <span>Book Transportation</span>
                </button>
              </form>
            ) : (
              <div className="text-center text-secondary py-5 small">
                Select a logistics provider on the left to activate booking panels.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transportation;
