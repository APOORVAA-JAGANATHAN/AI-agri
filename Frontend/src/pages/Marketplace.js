import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, ChevronRight, CheckCircle, ShieldAlert, Award } from 'lucide-react';
import predictionService from '../services/predictionService';
import cropService from '../services/cropService';
import Loading from '../components/Loading';

const Marketplace = () => {
  const { t, user } = useAuth();
  
  const [crops, setCrops] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newOrder, setNewOrder] = useState({
    farmerId: 2, // Default mock farmer Ramasamy
    cropId: 1,
    quantity: '',
    price: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Sample listing of farmers selling items
  const farmListings = [
    { id: 2, name: 'Farmer Ramasamy', district: 'Erode', crop: 'Turmeric (Erode Local)', price: 105, quantity: 15, rating: '4.8 ★' },
    { id: 6, name: 'Farmer Chinnasamy', district: 'Coimbatore', crop: 'Paddy (Ponni)', price: 36, quantity: 20, rating: '4.9 ★' },
    { id: 7, name: 'Farmer Palanisamy', district: 'Theni', crop: 'Banana (Grand Naine)', price: 24, quantity: 30, rating: '4.7 ★' },
    { id: 8, name: 'Farmer Murugesan', district: 'Salem', crop: 'Mango (Alphonso)', price: 75, quantity: 8, rating: '4.6 ★' }
  ];

  useEffect(() => {
    fetchMarketplace();
  }, []);

  const fetchMarketplace = async () => {
    setLoading(true);
    try {
      const cropsRes = await cropService.getAll();
      if (cropsRes.success) setCrops(cropsRes.crops);

      const ordersRes = await predictionService.getOrders();
      if (ordersRes.success) setOrders(ordersRes.orders);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!user) {
      setError('Please login to place trade orders.');
      return;
    }

    try {
      const res = await predictionService.createOrder({
        farmerId: Number(newOrder.farmerId),
        cropId: Number(newOrder.cropId),
        quantity: Number(newOrder.quantity),
        price: Number(newOrder.price)
      });

      if (res.success) {
        setMessage('Order created successfully. Farmer has been notified.');
        setNewOrder({ farmerId: 2, cropId: 1, quantity: '', price: '' });
        await fetchMarketplace();
      } else {
        setError(res.message || 'Error processing purchase.');
      }
    } catch (err) {
      setError('Connection failure.');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <ShoppingBag size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">Farmers Marketplace</h2>
      </div>

      {message && (
        <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-2 px-3 mb-4">
          {message}
        </div>
      )}

      {error && (
        <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4">
          {error}
        </div>
      )}

      <div className="row g-4 mb-5">
        {/* Marketplace listings */}
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Active Farm Commodities Available</h5>
            <div className="row g-3">
              {farmListings.map(listing => (
                <div key={listing.id} className="col-md-6">
                  <div className="glass-panel p-3 h-100 border-secondary border-opacity-10 d-flex flex-column glass-panel-hover">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h6 className="text-white fw-bold mb-0">{listing.crop}</h6>
                        <small className="text-secondary">{listing.name}</small>
                      </div>
                      <span className="badge bg-success bg-opacity-10 text-success">{listing.rating}</span>
                    </div>
                    <div className="text-secondary small mb-3">District: <strong>{listing.district}</strong></div>

                    <div className="p-2 rounded-3 mb-3 bg-dark bg-opacity-40" style={{ fontSize: '13px' }}>
                      <div className="d-flex justify-content-between text-secondary">
                        <span>Price rate:</span>
                        <span className="text-success fw-bold">₹{listing.price}/kg</span>
                      </div>
                      <div className="d-flex justify-content-between text-secondary mt-1">
                        <span>Available quantity:</span>
                        <span className="text-white">{listing.quantity} Tons</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const targetCrop = crops.find(c => listing.crop.includes(c.name.split(' ')[0]));
                        setNewOrder({
                          farmerId: listing.id,
                          cropId: targetCrop ? targetCrop.id : 1,
                          quantity: 1,
                          price: listing.price * 1000 // ton rate
                        });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="btn btn-glass-secondary btn-sm mt-auto w-100"
                    >
                      Buy Bulk
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Buy/Order Form */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-3 text-white">Place Trade Purchase Order</h5>
            <form onSubmit={handleCreateOrder}>
              <div className="mb-3">
                <label className="form-label text-secondary small">Select Farmer</label>
                <select 
                  value={newOrder.farmerId} 
                  onChange={(e) => setNewOrder({ ...newOrder, farmerId: e.target.value })} 
                  className="form-select glass-input shadow-none"
                >
                  {farmListings.map(f => (
                    <option key={f.id} value={f.id} className="bg-dark text-white">{f.name} ({f.district})</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label text-secondary small">Target Crop</label>
                <select 
                  value={newOrder.cropId} 
                  onChange={(e) => setNewOrder({ ...newOrder, cropId: e.target.value })} 
                  className="form-select glass-input shadow-none"
                >
                  {crops.map(c => (
                    <option key={c.id} value={c.id} className="bg-dark text-white">{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label text-secondary small">Quantity (Tons)</label>
                <input 
                  type="number" 
                  required
                  value={newOrder.quantity} 
                  onChange={(e) => setNewOrder({ ...newOrder, quantity: e.target.value })} 
                  className="form-control glass-input shadow-none" 
                  placeholder="e.g. 5"
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-secondary small">Offer Price (₹/Ton)</label>
                <input 
                  type="number" 
                  required
                  value={newOrder.price} 
                  onChange={(e) => setNewOrder({ ...newOrder, price: e.target.value })} 
                  className="form-control glass-input shadow-none" 
                  placeholder="e.g. 36000"
                />
              </div>

              <button type="submit" className="btn btn-glass w-100 py-3">
                Initiate Purchase Order
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="glass-panel p-4">
        <h5 className="fw-bold mb-3 text-white">Your Negotiation & Order History</h5>
        <div className="table-responsive">
          <table className="table table-dark table-hover table-borderless align-middle mb-0" style={{ background: 'transparent' }}>
            <thead>
              <tr className="border-bottom border-secondary border-opacity-10 text-secondary" style={{ fontSize: '13px' }}>
                <th>Order ID</th>
                <th>Crop</th>
                <th>Seller/Farmer</th>
                <th>Buyer</th>
                <th>Quantity</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map(o => (
                  <tr key={o.id} className="border-bottom border-secondary border-opacity-5">
                    <td>#{o.id}</td>
                    <td className="text-white fw-bold">{o.crop_name}</td>
                    <td className="text-secondary small">{o.farmer_name}</td>
                    <td className="text-secondary small">{o.buyer_name}</td>
                    <td className="text-white">{o.quantity} Tons</td>
                    <td className="text-success">₹{(o.quantity * o.price).toLocaleString()}</td>
                    <td>
                      <span className={`badge ${o.status === 'Accepted' || o.status === 'Delivered' ? 'bg-success' : 'bg-warning'} bg-opacity-10`} style={{ color: o.status === 'Accepted' || o.status === 'Delivered' ? '#10b981' : '#f59e0b', fontSize: '10px' }}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center text-secondary py-4 small">
                    No orders placed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Marketplace;
