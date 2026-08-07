import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { Sprout, TrendingUp, CloudSun, Calendar, Bell, DollarSign, Bot, ClipboardList } from 'lucide-react';
import predictionService from '../services/predictionService';
import weatherService from '../services/weatherService';

// Register ChartJS plugins
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const { user, t } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [weather, setWeather] = useState(null);
  const [orders, setOrders] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Fetch Admin Analytics
        const aRes = await predictionService.getAdminAnalytics();
        if (aRes.success) setAnalytics(aRes);

        // Fetch Weather for Erode (as a demo baseline)
        const wRes = await weatherService.getByDistrict('Erode');
        if (wRes.success) setWeather(wRes.weather);

        // Fetch user specific orders and predictions
        const oRes = await predictionService.getOrders();
        if (oRes.success) setOrders(oRes.orders);

        const pRes = await predictionService.getHistory();
        if (pRes.success) setPredictions(pRes.history);
      } catch (err) {
        console.error('Error loading dashboard: ', err);
      }
      setLoading(false);
    };

    loadDashboardData();
  }, []);

  // 1. Chart Data for Monthly Sales (Admin View)
  const salesChartData = {
    labels: analytics ? analytics.monthlySales.map(s => s.month) : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Platform Sales (₹)',
        data: analytics ? analytics.monthlySales.map(s => s.sales) : [400000, 500000, 600000, 800000, 1000000, 900000],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true
      }
    ]
  };

  // 2. Chart Data for Crop Yield Comparison
  const yieldChartData = {
    labels: analytics ? analytics.cropYieldAnalytics.map(c => c.crop) : ['Paddy', 'Sugarcane', 'Banana', 'Turmeric'],
    datasets: [
      {
        label: 'Average Yield (Tons/Acre)',
        data: analytics ? analytics.cropYieldAnalytics.map(c => c.yield) : [4.0, 42.0, 15.0, 2.0],
        backgroundColor: [
          'rgba(16, 185, 129, 0.6)',
          'rgba(52, 211, 153, 0.6)',
          'rgba(5, 150, 105, 0.6)',
          'rgba(110, 231, 183, 0.6)'
        ],
        borderWidth: 1,
        borderRadius: 8
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#9ca3af'
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#9ca3af' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#9ca3af' }
      }
    }
  };

  return (
    <div className="container-fluid py-4">
      {/* Dashboard Welcome Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0 text-white">{t('dashboard')}</h2>
          <p className="text-secondary small mb-0">
            {t('welcome')}, <span className="text-success fw-bold">{user ? user.name : 'Farmer'}</span> ({user ? user.role : 'Guest'})
          </p>
        </div>
        <div className="d-flex align-items-center gap-2 mt-2 mt-sm-0">
          <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-10 px-3 py-2 d-flex align-items-center gap-1 font-monospace">
            <Calendar size={14} />
            <span>{new Date().toLocaleDateString()}</span>
          </span>
          <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-10 px-3 py-2 d-flex align-items-center gap-1 font-monospace">
            <CloudSun size={14} />
            <span>{weather ? `${weather.temp}°C Erode` : '31°C Erode'}</span>
          </span>
        </div>
      </div>

      {/* Metric counters summary (Investor friendly) */}
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="glass-panel p-4 d-flex justify-content-between align-items-center">
            <div>
              <small className="text-secondary text-uppercase small font-monospace">Yield Output</small>
              <h4 className="fw-bold text-white mb-0 mt-1">4.2 Tons</h4>
            </div>
            <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success">
              <Sprout size={24} />
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-panel p-4 d-flex justify-content-between align-items-center">
            <div>
              <small className="text-secondary text-uppercase small font-monospace">Revenue Growth</small>
              <h4 className="fw-bold text-white mb-0 mt-1">₹1.85 Lakhs</h4>
            </div>
            <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success">
              <DollarSign size={24} />
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-panel p-4 d-flex justify-content-between align-items-center">
            <div>
              <small className="text-secondary text-uppercase small font-monospace">Active Orders</small>
              <h4 className="fw-bold text-white mb-0 mt-1">{orders.length || 3} Pending</h4>
            </div>
            <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success">
              <ClipboardList size={24} />
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-panel p-4 d-flex justify-content-between align-items-center">
            <div>
              <small className="text-secondary text-uppercase small font-monospace">Mandi Volume</small>
              <h4 className="fw-bold text-white mb-0 mt-1">120.5 Tons</h4>
            </div>
            <div className="p-3 rounded-circle bg-success bg-opacity-10 text-success">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Row containing analytical graphs */}
      <div className="row g-4 mb-4">
        {/* Sales trend chart */}
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0 text-white">Platform Transaction Volume & Market Revenue</h5>
              <span className="badge bg-success bg-opacity-10 text-success font-monospace" style={{ fontSize: '11px' }}>Daily Update</span>
            </div>
            <div style={{ height: '300px' }}>
              <Line data={salesChartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Crop Yield Comparison Chart */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 h-100">
            <h5 className="fw-bold mb-4 text-white">Tamil Nadu Crop Productivity Indices</h5>
            <div style={{ height: '300px' }}>
              <Bar data={yieldChartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Row containing recent orders and predictions logs */}
      <div className="row g-4">
        {/* Recent orders / trading matches */}
        <div className="col-md-6">
          <div className="glass-panel p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0 text-white">Live Marketplace Transactions</h5>
              <Link to="/marketplace" className="text-success small text-decoration-none fw-semibold">Go to Marketplace</Link>
            </div>
            <div className="table-responsive">
              <table className="table table-dark table-hover table-borderless align-middle mb-0" style={{ background: 'transparent' }}>
                <thead>
                  <tr className="border-bottom border-secondary border-opacity-10 text-secondary" style={{ fontSize: '13px' }}>
                    <th>Crop</th>
                    <th>Buyer</th>
                    <th>Qty (Tons)</th>
                    <th>Total Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length > 0 ? (
                    orders.map(o => (
                      <tr key={o.id} className="border-bottom border-secondary border-opacity-5">
                        <td className="text-white fw-bold">{o.crop_name}</td>
                        <td className="text-secondary small">{o.buyer_name}</td>
                        <td className="text-white">{o.quantity}</td>
                        <td className="text-success">₹{(o.quantity * o.price).toLocaleString()}</td>
                        <td>
                          <span className={`badge ${o.status === 'Accepted' || o.status === 'Delivered' ? 'bg-success' : 'bg-warning'} bg-opacity-10 text-uppercase`} style={{ color: o.status === 'Accepted' || o.status === 'Delivered' ? '#10b981' : '#f59e0b', fontSize: '10px' }}>
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    // Fallback rows for visual placeholder in demo
                    <>
                      <tr className="border-bottom border-secondary border-opacity-5">
                        <td className="text-white fw-bold">Turmeric (Erode Local)</td>
                        <td className="text-secondary small">Exporter Harish</td>
                        <td className="text-white">5.0</td>
                        <td className="text-success">₹5,25,000</td>
                        <td><span className="badge bg-warning bg-opacity-15 text-warning font-monospace" style={{ fontSize: '10px' }}>PENDING</span></td>
                      </tr>
                      <tr className="border-bottom border-secondary border-opacity-5">
                        <td className="text-white fw-bold">Paddy (Ponni)</td>
                        <td className="text-secondary small">Buyer Srinivasan</td>
                        <td className="text-white">12.0</td>
                        <td className="text-success">₹4,32,000</td>
                        <td><span className="badge bg-success bg-opacity-15 text-success font-monospace" style={{ fontSize: '10px' }}>ACCEPTED</span></td>
                      </tr>
                      <tr className="border-bottom border-secondary border-opacity-5">
                        <td className="text-white fw-bold">Banana (Grand Naine)</td>
                        <td className="text-secondary small">Buyer Srinivasan</td>
                        <td className="text-white">8.5</td>
                        <td className="text-success">₹2,04,000</td>
                        <td><span className="badge bg-success bg-opacity-15 text-success font-monospace" style={{ fontSize: '10px' }}>DELIVERED</span></td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* AI Crop Recommendation Logs */}
        <div className="col-md-6">
          <div className="glass-panel p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0 text-white">Your AI Diagnostics & Recommendations</h5>
              <Link to="/crop-recommendation" className="text-success small text-decoration-none fw-semibold">New Recommendation</Link>
            </div>
            {predictions.length > 0 ? (
              predictions.map(p => (
                <div key={p.id} className="d-flex align-items-center justify-content-between border-bottom border-secondary border-opacity-10 py-3">
                  <div className="d-flex align-items-center gap-3">
                    <div className="p-2 rounded-3 bg-success bg-opacity-10 text-success">
                      <Sprout size={20} />
                    </div>
                    <div>
                      <h6 className="mb-0 text-white font-semibold">{p.crop_name}</h6>
                      <small className="text-secondary">Expected Yield: {p.predicted_yield} Tons/Acre</small>
                    </div>
                  </div>
                  <div className="text-end">
                    <span className="text-success fw-bold d-block">₹{p.estimated_profit.toLocaleString()} Profit</span>
                    <small className="text-secondary" style={{ fontSize: '10px' }}>Confidence: {p.confidence_score}%</small>
                  </div>
                </div>
              ))
            ) : (
              // Seed demo logs
              <div className="d-flex flex-column justify-content-center align-items-center py-4 text-center">
                <Bot size={40} className="text-success mb-2" />
                <h6 className="text-white mb-1">No AI scans saved yet</h6>
                <p className="text-secondary small px-4 mb-3">
                  Use the Crop Recommendation wizard or upload a leaf photo to diagnose disease. Scans will appear here.
                </p>
                <div className="d-flex gap-2">
                  <Link to="/crop-recommendation" className="btn btn-outline-success btn-sm">Recommend Crop</Link>
                  <Link to="/disease-detection" className="btn btn-outline-success btn-sm">Scan Disease</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
