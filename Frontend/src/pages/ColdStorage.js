import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Warehouse, Calendar, CheckCircle } from 'lucide-react';
import predictionService from '../services/predictionService';
import Loading from '../components/Loading';

const ColdStorage = () => {
  const { t } = useAuth();
  
  const [storages, setStorages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStorage, setSelectedStorage] = useState(null);
  const [bookingDays, setBookingDays] = useState('');
  const [bookingQty, setBookingQty] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  useEffect(() => {
    const fetchStorages = async () => {
      try {
        const res = await predictionService.getColdStorage();
        if (res.success) {
          setStorages(res.coldStorage);
          if (res.coldStorage.length > 0) setSelectedStorage(res.coldStorage[0]);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchStorages();
  }, []);

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedStorage) return;
    const cost = Number(bookingDays) * Number(bookingQty) * selectedStorage.rental_cost;
    setBookingSuccess(
      `Storage Booked! ${bookingQty} Tons reserved at "${selectedStorage.name}" for ${bookingDays} days. Total rent estimation: ₹${cost.toLocaleString()}. Booking receipt sent to email.`
    );
    setBookingDays('');
    setBookingQty('');
  };

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Warehouse size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">Nearby Cold Storage & Preservation Reserves</h2>
      </div>

      {bookingSuccess && (
        <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-3 px-3 mb-4 d-flex align-items-center gap-2">
          <CheckCircle size={18} />
          <span>{bookingSuccess}</span>
        </div>
      )}

      <div className="row g-4">
        {/* Storages list */}
        <div className="col-lg-7">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Cold Chambers & Warehouse Centers</h5>
            <div className="row g-3">
              {storages.map(st => (
                <div 
                  key={st.id} 
                  onClick={() => setSelectedStorage(st)}
                  className={`glass-panel p-3 border-secondary border-opacity-10 d-flex justify-content-between align-items-center cursor-pointer glass-panel-hover ${selectedStorage && selectedStorage.id === st.id ? 'border-success bg-success bg-opacity-5' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <div>
                    <h6 className="text-white fw-bold mb-0">{st.name}</h6>
                    <small className="text-secondary">District: {st.district} | Contact: {st.contact_info}</small>
                    <div className="progress mt-2" style={{ height: '6px', background: 'rgba(255,255,255,0.05)', width: '200px' }}>
                      <div className="progress-bar bg-success" role="progressbar" style={{ width: `${(st.available_capacity / st.capacity) * 100}%` }} aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                    <small className="text-secondary" style={{ fontSize: '10px' }}>Available: {st.available_capacity} / {st.capacity} Tons</small>
                  </div>
                  <div className="text-end">
                    <span className="text-success fw-bold d-block">₹{st.rental_cost}/Ton/Day</span>
                    <span className="text-secondary small">Rental Rate</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="col-lg-5">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Chamber Rental Calculator</h5>
            
            {selectedStorage ? (
              <form onSubmit={handleBook}>
                <div className="p-3 mb-4 rounded-4 bg-dark bg-opacity-35" style={{ border: '1px solid var(--panel-border)' }}>
                  <div className="text-secondary small">Selected Facility:</div>
                  <div className="text-white fw-bold fs-6">{selectedStorage.name}</div>
                  <div className="text-secondary small mt-1">District Location:</div>
                  <div className="text-white small">{selectedStorage.district}</div>
                  <div className="text-secondary small mt-1 font-semibold">Available capacity:</div>
                  <div className="text-success small fw-semibold">{selectedStorage.available_capacity} Tons left</div>
                </div>

                <div className="mb-3">
                  <label className="form-label text-secondary small">Volume to Reserve (Tons)</label>
                  <input
                    type="number"
                    required
                    max={selectedStorage.available_capacity}
                    value={bookingQty}
                    onChange={(e) => setBookingQty(e.target.value)}
                    className="form-control glass-input shadow-none"
                    placeholder={`Max ${selectedStorage.available_capacity} Tons`}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label text-secondary small">Preservation Duration (Days)</label>
                  <input
                    type="number"
                    required
                    value={bookingDays}
                    onChange={(e) => setBookingDays(e.target.value)}
                    className="form-control glass-input shadow-none"
                    placeholder="e.g. 30"
                  />
                </div>

                <div className="mb-4 p-3 rounded-4 bg-dark bg-opacity-20 d-flex justify-content-between align-items-center" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
                  <span className="text-secondary small">Estimated Rent Cost:</span>
                  <span className="text-success fw-bold fs-5">
                    ₹{bookingDays && bookingQty ? (Number(bookingDays) * Number(bookingQty) * selectedStorage.rental_cost).toLocaleString() : '0'}
                  </span>
                </div>

                <button type="submit" className="btn btn-glass w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                  <Calendar size={18} />
                  <span>Reserve Storage Space</span>
                </button>
              </form>
            ) : (
              <div className="text-center text-secondary py-5 small">
                Select a warehouse center on the left to activate reserving calculator panels.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColdStorage;
