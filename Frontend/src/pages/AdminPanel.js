import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Settings, Users, Sprout, Bot, DollarSign, ShieldCheck, 
  UserCheck, Plus, Search, Filter, Trash2, Edit, CheckCircle, 
  AlertTriangle, Scan, Leaf, TrendingUp, Landmark, Warehouse, Globe, Eye
} from 'lucide-react';
import adminService from '../services/adminService';
import Loading from '../components/Loading';

const AdminPanel = () => {
  const { t } = useAuth();
  
  // Tab state: 'overview' | 'users' | 'farmers' | 'officers' | 'ai-logs' | 'sales' | 'crops' | 'prices' | 'schemes-storage' | 'settings'
  const [activeTab, setActiveTab] = useState('overview');

  // Stats state
  const [stats, setStats] = useState({
    registeredFarmers: 0,
    totalUsers: 0,
    aiCalculations: 0,
    grossSalesValue: 0
  });

  // Module data states
  const [usersList, setUsersList] = useState([]);
  const [userRoleFilter, setUserRoleFilter] = useState('All');
  const [userSearch, setUserSearch] = useState('');
  
  const [farmersList, setFarmersList] = useState([]);
  const [officersList, setOfficersList] = useState([]);
  
  const [aiLogs, setAiLogs] = useState([]);
  const [aiTypeFilter, setAiTypeFilter] = useState('All');
  
  const [salesList, setSalesList] = useState([]);
  const [salesFarmerSearch, setSalesFarmerSearch] = useState('');
  const [salesBuyerSearch, setSalesBuyerSearch] = useState('');
  const [salesCategoryFilter, setSalesCategoryFilter] = useState('All');
  const [totalSalesRevenue, setTotalSalesRevenue] = useState(0);

  const [cropsList, setCropsList] = useState([]);
  const [pricesList, setPricesList] = useState([]);

  // Modals & form state
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [selectedUserModal, setSelectedUserModal] = useState(null);
  const [showAddOfficerModal, setShowAddOfficerModal] = useState(false);
  const [newOfficer, setNewOfficer] = useState({ name: '', email: '', password: '', department: 'Agri Extension Wing' });

  const [showAddCropModal, setShowAddCropModal] = useState(false);
  const [newCrop, setNewCrop] = useState({ name: '', category: 'Cereals', season: 'Kharif', water_requirement: 'Medium', soil_requirement: 'Loamy', investment_per_acre: 20000, expected_profit: 45000 });

  const [showAddTransactionModal, setShowAddTransactionModal] = useState(false);
  const [newTxn, setNewTxn] = useState({ farmer_name: 'Farmer Ramasamy', buyer_name: 'ABC Export Co', product_name: 'Turmeric', quantity: '500 kg', price_per_unit: 150, amount: 75000, crop_category: 'Spices', payment_status: 'Completed' });

  useEffect(() => {
    fetchDashboardOverview();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'farmers') fetchFarmers();
    if (activeTab === 'officers') fetchOfficers();
    if (activeTab === 'ai-logs') fetchAiLogs();
    if (activeTab === 'sales') fetchSales();
    if (activeTab === 'crops') fetchCrops();
    if (activeTab === 'prices') fetchPrices();
  }, [activeTab, userRoleFilter, userSearch, aiTypeFilter, salesFarmerSearch, salesBuyerSearch, salesCategoryFilter]);

  const fetchDashboardOverview = async () => {
    setLoading(true);
    try {
      const res = await adminService.getDashboardOverview();
      if (res.success) {
        setStats(res.stats);
      }
      // Pre-fetch sales & AI logs for overview previews
      const salesRes = await adminService.getSales();
      if (salesRes.success) setSalesList(salesRes.transactions);
      
      const aiRes = await adminService.getAiRequests();
      if (aiRes.success) setAiLogs(aiRes.aiRequests);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const fetchUsers = async () => {
    try {
      const res = await adminService.getUsers(userRoleFilter, userSearch);
      if (res.success) setUsersList(res.users);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFarmers = async () => {
    try {
      const res = await adminService.getFarmers();
      if (res.success) setFarmersList(res.farmers);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchOfficers = async () => {
    try {
      const res = await adminService.getOfficers();
      if (res.success) setOfficersList(res.officers);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAiLogs = async () => {
    try {
      const res = await adminService.getAiRequests(aiTypeFilter);
      if (res.success) setAiLogs(res.aiRequests);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSales = async () => {
    try {
      const res = await adminService.getSales(salesFarmerSearch, salesBuyerSearch, salesCategoryFilter);
      if (res.success) {
        setSalesList(res.transactions);
        setTotalSalesRevenue(res.totalRevenue);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCrops = async () => {
    try {
      const res = await adminService.getCrops();
      if (res.success) setCropsList(res.crops);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPrices = async () => {
    try {
      const res = await adminService.getMarketPrices();
      if (res.success) setPricesList(res.prices);
    } catch (err) {
      console.error(err);
    }
  };

  // User Actions
  const handleToggleStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
    try {
      const res = await adminService.toggleUserStatus(userId, newStatus);
      if (res.success) {
        setMessage(res.message);
        fetchUsers();
        fetchFarmers();
        fetchDashboardOverview();
      }
    } catch (err) {
      setError('Failed to update status.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to remove this user from the platform?')) return;
    try {
      const res = await adminService.deleteUser(userId);
      if (res.success) {
        setMessage(res.message);
        fetchUsers();
        fetchDashboardOverview();
      }
    } catch (err) {
      setError('Failed to delete user.');
    }
  };

  // Add Officer
  const handleAddOfficer = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const res = await adminService.createOfficer(newOfficer);
      if (res.success) {
        setMessage(res.message);
        setShowAddOfficerModal(false);
        setNewOfficer({ name: '', email: '', password: '', department: 'Agri Extension Wing' });
        fetchOfficers();
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Error creating officer account.');
    }
  };

  const handleVerifyOfficer = async (officerId, status) => {
    try {
      const res = await adminService.verifyOfficer(officerId, status);
      if (res.success) {
        setMessage(res.message);
        fetchOfficers();
      }
    } catch (err) {
      setError('Error verifying officer.');
    }
  };

  // Add Transaction
  const handleAddTransaction = async (e) => {
    e.preventDefault();
    try {
      const res = await adminService.createTransaction(newTxn);
      if (res.success) {
        setMessage(res.message);
        setShowAddTransactionModal(false);
        fetchSales();
        fetchDashboardOverview();
      }
    } catch (err) {
      setError('Error adding transaction.');
    }
  };

  // Add Crop
  const handleAddCrop = async (e) => {
    e.preventDefault();
    try {
      const res = await adminService.createCrop(newCrop);
      if (res.success) {
        setMessage(res.message);
        setShowAddCropModal(false);
        fetchCrops();
      }
    } catch (err) {
      setError('Error adding crop entry.');
    }
  };

  const handleDeleteCrop = async (cropId) => {
    if (!window.confirm('Delete this crop entry?')) return;
    try {
      const res = await adminService.deleteCrop(cropId);
      if (res.success) {
        setMessage(res.message);
        fetchCrops();
      }
    } catch (err) {
      setError('Error deleting crop.');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container-fluid py-4">
      {/* Header Banner */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div className="d-flex align-items-center gap-3">
          <div className="p-3 rounded-circle bg-danger bg-opacity-10 text-danger border border-danger border-opacity-20">
            <Settings size={32} />
          </div>
          <div>
            <h2 className="fw-bold text-white m-0">Platform Admin Control Panel</h2>
            <p className="text-secondary small mb-0">Complete Agriculture System & User Operations Suite</p>
          </div>
        </div>

        <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-20 px-3 py-2 rounded-pill font-monospace">
          ⚡ System Operational Mode
        </span>
      </div>

      {/* Global Alerts */}
      {message && (
        <div className="alert alert-success glass-panel border-success border-opacity-25 text-success py-2 px-3 mb-4 d-flex justify-content-between align-items-center">
          <span className="d-flex align-items-center gap-2">
            <CheckCircle size={18} /> {message}
          </span>
          <button onClick={() => setMessage('')} className="btn-close btn-close-white small"></button>
        </div>
      )}
      {error && (
        <div className="alert alert-danger glass-panel border-danger border-opacity-25 text-danger py-2 px-3 mb-4 d-flex justify-content-between align-items-center">
          <span className="d-flex align-items-center gap-2">
            <AlertTriangle size={18} /> {error}
          </span>
          <button onClick={() => setError('')} className="btn-close btn-close-white small"></button>
        </div>
      )}

      {/* Admin Module Navigation Tabs */}
      <div className="glass-panel p-2 mb-4 d-flex gap-2 overflow-x-auto flex-nowrap" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <button 
          onClick={() => setActiveTab('overview')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'overview' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          📊 Overview
        </button>
        <button 
          onClick={() => setActiveTab('users')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'users' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          👥 Total Users ({stats.totalUsers})
        </button>
        <button 
          onClick={() => setActiveTab('farmers')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'farmers' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          👨‍🌾 Farmers ({stats.registeredFarmers})
        </button>
        <button 
          onClick={() => setActiveTab('officers')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'officers' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          👮 Officers
        </button>
        <button 
          onClick={() => setActiveTab('ai-logs')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'ai-logs' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          🤖 AI Requests ({stats.aiCalculations})
        </button>
        <button 
          onClick={() => setActiveTab('sales')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'sales' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          💰 Sales & Revenue
        </button>
        <button 
          onClick={() => setActiveTab('crops')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'crops' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          🌾 Crops Catalog
        </button>
        <button 
          onClick={() => setActiveTab('prices')} 
          className={`btn btn-sm px-3 py-2 rounded-3 text-nowrap fw-semibold ${activeTab === 'prices' ? 'btn-danger text-white' : 'btn-outline-secondary text-secondary border-0'}`}
        >
          📈 Mandi Prices
        </button>
      </div>

      {/* ----------------- TAB 1: OVERVIEW ----------------- */}
      {activeTab === 'overview' && (
        <div>
          {/* 4 Clickable Dashboard Metric Cards */}
          <div className="row g-4 mb-5">
            
            {/* 1. Total Platform Users Card */}
            <div className="col-md-3">
              <div 
                onClick={() => setActiveTab('users')} 
                className="glass-panel p-4 text-center glass-panel-hover border-primary border-opacity-25 role-button shadow cursor-pointer position-relative overflow-hidden"
                title="Click to view User Management"
                style={{ cursor: 'pointer' }}
              >
                <div className="position-absolute top-0 end-0 p-2 text-primary opacity-25">
                  <Eye size={40} />
                </div>
                <Users size={36} className="text-primary mb-2" />
                <h2 className="fw-bold text-white mb-0 display-6">{stats.totalUsers}</h2>
                <span className="text-secondary small text-uppercase fw-semibold">Total Platform Users</span>
                <small className="d-block text-primary mt-2" style={{ fontSize: '11px' }}>👉 Click to Manage Users</small>
              </div>
            </div>

            {/* 2. Registered Farmers Card */}
            <div className="col-md-3">
              <div 
                onClick={() => setActiveTab('farmers')} 
                className="glass-panel p-4 text-center glass-panel-hover border-success border-opacity-25 role-button shadow cursor-pointer position-relative overflow-hidden"
                title="Click to view Farmer Directory"
                style={{ cursor: 'pointer' }}
              >
                <div className="position-absolute top-0 end-0 p-2 text-success opacity-25">
                  <Sprout size={40} />
                </div>
                <Sprout size={36} className="text-success mb-2" />
                <h2 className="fw-bold text-white mb-0 display-6">{stats.registeredFarmers}</h2>
                <span className="text-secondary small text-uppercase fw-semibold">Registered Farmers</span>
                <small className="d-block text-success mt-2" style={{ fontSize: '11px' }}>👉 Click to View Farmers</small>
              </div>
            </div>

            {/* 3. AI Crop Calculations Card */}
            <div className="col-md-3">
              <div 
                onClick={() => setActiveTab('ai-logs')} 
                className="glass-panel p-4 text-center glass-panel-hover border-warning border-opacity-25 role-button shadow cursor-pointer position-relative overflow-hidden"
                title="Click to view AI Activity Logs"
                style={{ cursor: 'pointer' }}
              >
                <div className="position-absolute top-0 end-0 p-2 text-warning opacity-25">
                  <Bot size={40} />
                </div>
                <Bot size={36} className="text-warning mb-2" />
                <h2 className="fw-bold text-white mb-0 display-6">{stats.aiCalculations}</h2>
                <span className="text-secondary small text-uppercase fw-semibold">AI Crop Calculations</span>
                <small className="d-block text-warning mt-2" style={{ fontSize: '11px' }}>👉 Click to Monitor AI</small>
              </div>
            </div>

            {/* 4. Gross Sales Value Card */}
            <div className="col-md-3">
              <div 
                onClick={() => setActiveTab('sales')} 
                className="glass-panel p-4 text-center glass-panel-hover border-info border-opacity-25 role-button shadow cursor-pointer position-relative overflow-hidden"
                title="Click to view Sales Transactions"
                style={{ cursor: 'pointer' }}
              >
                <div className="position-absolute top-0 end-0 p-2 text-info opacity-25">
                  <DollarSign size={40} />
                </div>
                <DollarSign size={36} className="text-info mb-2" />
                <h2 className="fw-bold text-white mb-0 display-6">₹{stats.grossSalesValue.toLocaleString()}</h2>
                <span className="text-secondary small text-uppercase fw-semibold">Gross Sales Value</span>
                <small className="d-block text-info mt-2" style={{ fontSize: '11px' }}>👉 Click for Sales Ledger</small>
              </div>
            </div>

          </div>

          {/* Quick Previews Grid */}
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="glass-panel p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold text-white m-0">Recent Sales Transactions</h5>
                  <button onClick={() => setActiveTab('sales')} className="btn btn-sm btn-outline-info">View All Ledger</button>
                </div>
                <div className="table-responsive">
                  <table className="table table-dark table-hover small">
                    <thead>
                      <tr className="text-secondary">
                        <th>Farmer</th>
                        <th>Product</th>
                        <th>Buyer</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {salesList.slice(0, 4).map((s, idx) => (
                        <tr key={idx}>
                          <td className="fw-semibold text-white">{s.farmer_name}</td>
                          <td>{s.product_name}</td>
                          <td className="text-secondary">{s.buyer_name}</td>
                          <td className="fw-bold text-success">₹{Number(s.amount).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="glass-panel p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold text-white m-0">Recent AI Assistant & Diagnostics Logs</h5>
                  <button onClick={() => setActiveTab('ai-logs')} className="btn btn-sm btn-outline-warning">View All AI Logs</button>
                </div>
                <div className="table-responsive">
                  <table className="table table-dark table-hover small">
                    <thead>
                      <tr className="text-secondary">
                        <th>Type</th>
                        <th>Farmer</th>
                        <th>Crop</th>
                        <th>Recommendation Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {aiLogs.slice(0, 4).map((a, idx) => (
                        <tr key={idx}>
                          <td><span className="badge bg-warning bg-opacity-20 text-warning">{a.type}</span></td>
                          <td className="fw-semibold text-white">{a.farmer_name}</td>
                          <td>{a.crop_name}</td>
                          <td className="text-secondary text-truncate" style={{ maxWidth: '180px' }}>{a.recommendation_result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ----------------- TAB 2: TOTAL USERS ----------------- */}
      {activeTab === 'users' && (
        <div className="glass-panel p-4 border-0 shadow">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <h4 className="fw-bold text-white m-0">User Account Management</h4>

            {/* Filter controls */}
            <div className="d-flex gap-2 flex-wrap">
              <input 
                type="text" 
                placeholder="Search name or email..." 
                value={userSearch} 
                onChange={(e) => setUserSearch(e.target.value)} 
                className="form-control glass-input shadow-none text-white" 
                style={{ width: '220px' }} 
              />
              <select 
                value={userRoleFilter} 
                onChange={(e) => setUserRoleFilter(e.target.value)} 
                className="form-select glass-input shadow-none text-white bg-dark" 
                style={{ width: '180px' }}
              >
                <option value="All">All User Roles</option>
                <option value="Farmer">Farmers</option>
                <option value="Buyer">Buyers</option>
                <option value="Exporter">Exporters</option>
                <option value="Government Officer">Government Officers</option>
                <option value="Admin">Admins</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>User ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Assigned Role</th>
                  <th>Account Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((u) => (
                  <tr key={u.id}>
                    <td className="font-monospace text-secondary">#USR-{u.id}</td>
                    <td className="fw-semibold text-white">{u.name}</td>
                    <td className="text-secondary">{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === 'Admin' ? 'bg-danger' : u.role === 'Farmer' ? 'bg-success' : u.role === 'Government Officer' ? 'bg-primary' : 'bg-info'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${u.status === 'Blocked' ? 'bg-danger' : 'bg-success'} bg-opacity-20 ${u.status === 'Blocked' ? 'text-danger' : 'text-success'}`}>
                        {u.status || 'Active'}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button onClick={() => setSelectedUserModal(u)} className="btn btn-sm btn-outline-info">View</button>
                        <button onClick={() => handleToggleStatus(u.id, u.status || 'Active')} className="btn btn-sm btn-outline-warning">
                          {u.status === 'Blocked' ? 'Activate' : 'Block'}
                        </button>
                        <button onClick={() => handleDeleteUser(u.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 3: REGISTERED FARMERS ----------------- */}
      {activeTab === 'farmers' && (
        <div className="glass-panel p-4 border-0 shadow">
          <h4 className="fw-bold text-white mb-4">Registered Farmer Directory</h4>
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>Farmer ID</th>
                  <th>Farmer Name</th>
                  <th>Email</th>
                  <th>District / Location</th>
                  <th>Farm Size</th>
                  <th>Current Crop</th>
                  <th>Soil & Water Specs</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {farmersList.map((f) => (
                  <tr key={f.user_id}>
                    <td className="font-monospace text-success">#FARM-{f.farmer_id || f.user_id}</td>
                    <td className="fw-semibold text-white">{f.name}</td>
                    <td className="text-secondary">{f.email}</td>
                    <td>{f.district} ({f.village || 'Block'})</td>
                    <td>{f.farm_size} Acres</td>
                    <td className="text-success fw-semibold">{f.current_crop || 'Paddy'}</td>
                    <td className="text-secondary small">{f.soil_type} • {f.water_source}</td>
                    <td>
                      <span className={`badge ${f.status === 'Blocked' ? 'bg-danger' : 'bg-success'}`}>
                        {f.status || 'Active'}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <button onClick={() => setSelectedUserModal(f)} className="btn btn-sm btn-outline-success">View Details</button>
                        <button onClick={() => handleToggleStatus(f.user_id, f.status || 'Active')} className="btn btn-sm btn-outline-warning">
                          {f.status === 'Blocked' ? 'Unblock' : 'Block'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 4: OFFICERS MANAGEMENT ----------------- */}
      {activeTab === 'officers' && (
        <div className="glass-panel p-4 border-0 shadow">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <div>
              <h4 className="fw-bold text-white m-0">Government Agriculture Officers</h4>
              <p className="text-secondary small mb-0">Officer Credentials & Official Extension Wing Directory</p>
            </div>
            <button onClick={() => setShowAddOfficerModal(true)} className="btn btn-danger py-2 px-3 d-flex align-items-center gap-2">
              <Plus size={18} /> Add New Officer Account
            </button>
          </div>

          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>Officer ID</th>
                  <th>Officer Name</th>
                  <th>Department / Wing</th>
                  <th>Official Email</th>
                  <th>Role</th>
                  <th>Verification Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {officersList.map((off) => (
                  <tr key={off.id}>
                    <td className="font-monospace text-primary">#OFF-{off.id}</td>
                    <td className="fw-semibold text-white">{off.name}</td>
                    <td className="text-secondary">{off.department || 'Agri Extension Wing'}</td>
                    <td className="text-primary font-monospace">{off.email}</td>
                    <td><span className="badge bg-primary">{off.role}</span></td>
                    <td>
                      <span className={`badge ${off.verification_status === 'Verified' ? 'bg-success' : 'bg-warning'}`}>
                        {off.verification_status || 'Verified'}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => handleVerifyOfficer(off.id, 'Verified')} className="btn btn-sm btn-outline-success">
                        Verify Officer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 5: AI ACTIVITY LOGS ----------------- */}
      {activeTab === 'ai-logs' && (
        <div className="glass-panel p-4 border-0 shadow">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <div>
              <h4 className="fw-bold text-white m-0">AI Crop & Fertilizer Diagnostic Logs</h4>
              <p className="text-secondary small mb-0">Total Calculations Performed: <strong className="text-warning">{stats.aiCalculations}</strong></p>
            </div>
            <select 
              value={aiTypeFilter} 
              onChange={(e) => setAiTypeFilter(e.target.value)} 
              className="form-select glass-input shadow-none text-white bg-dark"
              style={{ width: '220px' }}
            >
              <option value="All">All Diagnostic Types</option>
              <option value="Crop Recommendation">Crop Recommendation</option>
              <option value="Fertilizer Recommendation">Fertilizer Recommendation</option>
              <option value="Disease Detection">Disease Detection</option>
            </select>
          </div>

          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>Request ID</th>
                  <th>Diagnostic Type</th>
                  <th>Farmer Name</th>
                  <th>Target Crop</th>
                  <th>Soil & Field Parameters</th>
                  <th>AI Output Prescription</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {aiLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="font-monospace text-warning">#AI-{log.id}</td>
                    <td><span className="badge bg-warning bg-opacity-20 text-warning">{log.type}</span></td>
                    <td className="fw-semibold text-white">{log.farmer_name}</td>
                    <td className="text-success">{log.crop_name}</td>
                    <td className="text-secondary small">{log.soil_details}</td>
                    <td className="small text-white" style={{ maxWidth: '280px' }}>{log.recommendation_result}</td>
                    <td className="text-secondary small">{log.requested_date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 6: SALES & TRANSACTIONS ----------------- */}
      {activeTab === 'sales' && (
        <div className="glass-panel p-4 border-0 shadow">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <div>
              <h4 className="fw-bold text-white m-0">Platform Sales & Transaction Ledger</h4>
              <p className="text-secondary small mb-0">Total Filtered Gross Revenue: <strong className="text-success fs-5">₹{totalSalesRevenue.toLocaleString()}</strong></p>
            </div>
            <button onClick={() => setShowAddTransactionModal(true)} className="btn btn-success py-2 px-3 d-flex align-items-center gap-2">
              <Plus size={18} /> Record New Sales Transaction
            </button>
          </div>

          {/* Sales Filter Toolbar */}
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <input 
                type="text" 
                placeholder="Filter by Farmer Name..." 
                value={salesFarmerSearch} 
                onChange={(e) => setSalesFarmerSearch(e.target.value)} 
                className="form-control glass-input text-white shadow-none" 
              />
            </div>
            <div className="col-md-4">
              <input 
                type="text" 
                placeholder="Filter by Buyer Name..." 
                value={salesBuyerSearch} 
                onChange={(e) => setSalesBuyerSearch(e.target.value)} 
                className="form-control glass-input text-white shadow-none" 
              />
            </div>
            <div className="col-md-4">
              <select 
                value={salesCategoryFilter} 
                onChange={(e) => setSalesCategoryFilter(e.target.value)} 
                className="form-select glass-input text-white bg-dark shadow-none"
              >
                <option value="All">All Crop Categories</option>
                <option value="Spices">Spices</option>
                <option value="Cereals">Cereals</option>
                <option value="Fruits">Fruits</option>
                <option value="Plantation Crops">Plantation Crops</option>
                <option value="Vegetables">Vegetables</option>
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>Transaction ID</th>
                  <th>Farmer / Seller</th>
                  <th>Buyer Name</th>
                  <th>Crop Product</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total Amount</th>
                  <th>Date</th>
                  <th>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {salesList.map((t) => (
                  <tr key={t.id}>
                    <td className="font-monospace text-info">{t.transaction_id || `#TXN-${t.id}`}</td>
                    <td className="fw-semibold text-white">{t.farmer_name}</td>
                    <td className="text-secondary">{t.buyer_name}</td>
                    <td className="text-success fw-semibold">{t.product_name}</td>
                    <td>{t.quantity}</td>
                    <td>₹{t.price_per_unit}/unit</td>
                    <td className="fw-bold text-success fs-6">₹{Number(t.amount).toLocaleString()}</td>
                    <td className="text-secondary small">{t.transaction_date}</td>
                    <td>
                      <span className={`badge ${t.payment_status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                        {t.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 7: CROPS CATALOG ----------------- */}
      {activeTab === 'crops' && (
        <div className="glass-panel p-4 border-0 shadow">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold text-white m-0">Crop Knowledgebase & Recommendation Catalog</h4>
            <button onClick={() => setShowAddCropModal(true)} className="btn btn-success py-2 px-3 d-flex align-items-center gap-2">
              <Plus size={18} /> Add New Crop Entry
            </button>
          </div>

          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>Crop Name</th>
                  <th>Category</th>
                  <th>Season</th>
                  <th>Water Req.</th>
                  <th>Soil Requirement</th>
                  <th>Duration</th>
                  <th>Investment/Acre</th>
                  <th>Expected Profit</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cropsList.map((c) => (
                  <tr key={c.id}>
                    <td className="fw-bold text-white">{c.name}</td>
                    <td><span className="badge bg-success bg-opacity-20 text-success">{c.category || 'Cereals'}</span></td>
                    <td>{c.season}</td>
                    <td>{c.water_requirement}</td>
                    <td className="text-secondary small">{c.soil_requirement}</td>
                    <td>{c.duration} Days</td>
                    <td>₹{Number(c.investment_per_acre).toLocaleString()}</td>
                    <td className="text-success fw-bold">₹{Number(c.expected_profit).toLocaleString()}</td>
                    <td>
                      <button onClick={() => handleDeleteCrop(c.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 8: MANDI PRICES ----------------- */}
      {activeTab === 'prices' && (
        <div className="glass-panel p-4 border-0 shadow">
          <h4 className="fw-bold text-white mb-4">Mandi Daily Market Price Feed</h4>
          <div className="table-responsive">
            <table className="table table-dark table-hover align-middle">
              <thead>
                <tr className="text-secondary small">
                  <th>Mandi / Market</th>
                  <th>District</th>
                  <th>Crop</th>
                  <th>Min Price</th>
                  <th>Max Price</th>
                  <th>Modal Price</th>
                  <th>Arrival Qty</th>
                </tr>
              </thead>
              <tbody>
                {pricesList.map((p) => (
                  <tr key={p.id}>
                    <td className="fw-semibold text-white">{p.market_name}</td>
                    <td className="text-secondary">{p.district}</td>
                    <td className="text-success fw-semibold">{p.crop_name}</td>
                    <td>₹{p.min_price}</td>
                    <td>₹{p.max_price}</td>
                    <td className="fw-bold text-success">₹{p.modal_price}/kg</td>
                    <td>{p.arrival_qty} Tons</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User Details View Modal */}
      {selectedUserModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content glass-panel border-secondary text-white p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold m-0 text-white">Profile Details: {selectedUserModal.name}</h5>
                <button onClick={() => setSelectedUserModal(null)} className="btn-close btn-close-white"></button>
              </div>
              <div className="small text-secondary mb-3">
                <div>Email: <strong className="text-white">{selectedUserModal.email}</strong></div>
                <div>Role: <strong className="text-success">{selectedUserModal.role}</strong></div>
                <div>District: <strong className="text-white">{selectedUserModal.district || 'Coimbatore'}</strong></div>
                <div>Farm Size: <strong className="text-white">{selectedUserModal.farm_size || '4.5'} Acres</strong></div>
              </div>
              <button onClick={() => setSelectedUserModal(null)} className="btn btn-outline-secondary w-100">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Officer Modal */}
      {showAddOfficerModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content glass-panel border-primary text-white p-4">
              <h5 className="fw-bold text-white mb-3">Add Government Officer Account</h5>
              <form onSubmit={handleAddOfficer}>
                <div className="mb-3">
                  <label className="form-label text-secondary small">Officer Full Name</label>
                  <input type="text" required value={newOfficer.name} onChange={(e) => setNewOfficer({ ...newOfficer, name: e.target.value })} className="form-control glass-input text-white" placeholder="Dr. S. Selvam" />
                </div>
                <div className="mb-3">
                  <label className="form-label text-secondary small">Official Email Address</label>
                  <input type="email" required value={newOfficer.email} onChange={(e) => setNewOfficer({ ...newOfficer, email: e.target.value })} className="form-control glass-input text-white" placeholder="selvam@tn.gov.in" />
                </div>
                <div className="mb-3">
                  <label className="form-label text-secondary small">Login Password</label>
                  <input type="password" required value={newOfficer.password} onChange={(e) => setNewOfficer({ ...newOfficer, password: e.target.value })} className="form-control glass-input text-white" placeholder="password123" />
                </div>
                <div className="mb-4">
                  <label className="form-label text-secondary small">Department / Wing</label>
                  <input type="text" value={newOfficer.department} onChange={(e) => setNewOfficer({ ...newOfficer, department: e.target.value })} className="form-control glass-input text-white" />
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-danger w-50">Create & Verify</button>
                  <button type="button" onClick={() => setShowAddOfficerModal(false)} className="btn btn-outline-secondary w-50">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Transaction Modal */}
      {showAddTransactionModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content glass-panel border-success text-white p-4">
              <h5 className="fw-bold text-white mb-3">Record Sales Transaction</h5>
              <form onSubmit={handleAddTransaction}>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label text-secondary small">Farmer Name</label>
                    <input type="text" required value={newTxn.farmer_name} onChange={(e) => setNewTxn({ ...newTxn, farmer_name: e.target.value })} className="form-control glass-input text-white" />
                  </div>
                  <div className="col-6">
                    <label className="form-label text-secondary small">Buyer Name</label>
                    <input type="text" required value={newTxn.buyer_name} onChange={(e) => setNewTxn({ ...newTxn, buyer_name: e.target.value })} className="form-control glass-input text-white" />
                  </div>
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label text-secondary small">Product Name</label>
                    <input type="text" required value={newTxn.product_name} onChange={(e) => setNewTxn({ ...newTxn, product_name: e.target.value })} className="form-control glass-input text-white" />
                  </div>
                  <div className="col-6">
                    <label className="form-label text-secondary small">Quantity</label>
                    <input type="text" required value={newTxn.quantity} onChange={(e) => setNewTxn({ ...newTxn, quantity: e.target.value })} className="form-control glass-input text-white" />
                  </div>
                </div>
                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <label className="form-label text-secondary small">Unit Price (₹)</label>
                    <input type="number" required value={newTxn.price_per_unit} onChange={(e) => setNewTxn({ ...newTxn, price_per_unit: Number(e.target.value), amount: Number(e.target.value) * 500 })} className="form-control glass-input text-white" />
                  </div>
                  <div className="col-6">
                    <label className="form-label text-secondary small">Total Amount (₹)</label>
                    <input type="number" required value={newTxn.amount} onChange={(e) => setNewTxn({ ...newTxn, amount: Number(e.target.value) })} className="form-control glass-input text-white" />
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-success w-50">Record Sale</button>
                  <button type="button" onClick={() => setShowAddTransactionModal(false)} className="btn btn-outline-secondary w-50">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Crop Modal */}
      {showAddCropModal && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content glass-panel border-success text-white p-4">
              <h5 className="fw-bold text-white mb-3">Add New Crop Entry</h5>
              <form onSubmit={handleAddCrop}>
                <div className="mb-2">
                  <label className="form-label text-secondary small">Crop Name</label>
                  <input type="text" required value={newCrop.name} onChange={(e) => setNewCrop({ ...newCrop, name: e.target.value })} className="form-control glass-input text-white" />
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label text-secondary small">Category</label>
                    <select value={newCrop.category} onChange={(e) => setNewCrop({ ...newCrop, category: e.target.value })} className="form-select glass-input text-white bg-dark">
                      <option value="Cereals">Cereals</option>
                      <option value="Spices">Spices</option>
                      <option value="Fruits">Fruits</option>
                      <option value="Vegetables">Vegetables</option>
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label text-secondary small">Season</label>
                    <select value={newCrop.season} onChange={(e) => setNewCrop({ ...newCrop, season: e.target.value })} className="form-select glass-input text-white bg-dark">
                      <option value="Kharif">Kharif</option>
                      <option value="Rabi">Rabi</option>
                      <option value="Zaid">Zaid</option>
                      <option value="Year-round">Year-round</option>
                    </select>
                  </div>
                </div>
                <div className="d-flex gap-2 mt-3">
                  <button type="submit" className="btn btn-success w-50">Save Crop</button>
                  <button type="button" onClick={() => setShowAddCropModal(false)} className="btn btn-outline-secondary w-50">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminPanel;
