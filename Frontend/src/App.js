import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages Import
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import CropManagement from './pages/CropManagement';
import DiseasePrediction from './pages/DiseasePrediction';
import Reports from './pages/Reports';
import Fertilizer from './pages/Fertilizer';
import MarketPrice from './pages/MarketPrice';
import Weather from './pages/Weather';
import NotFound from './pages/NotFound';
import FarmerPage from './pages/Farmer';
import AdminPanel from './pages/AdminPanel';
import AdminLogin from './pages/AdminLogin';
import Seasons from './pages/Seasons';
import DigitalTwin from './pages/DigitalTwin';
import FarmingCalendar from './pages/FarmingCalendar';
import VoiceFloatingButton from './components/VoiceFloatingButton';

// Static Pages Import
import AiAssistant from './pages/AiAssistant';
import ExportImport from './pages/ExportTracking';
import Marketplace from './pages/Marketplace';
import Transportation from './pages/Transportation';
import ColdStorage from './pages/ColdStorage';
import BankingSchemes from './pages/BankingSchemes';
import News from './pages/News';
import { AboutPage, ServicesPage, PricingPage, ContactPage } from './pages/StaticPages';

const AppContent = () => {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        
        {/* Main Content Layout Grid */}
        <Routes>
          {/* Public Home Page & Centered layouts for login/signup without Sidebar */}
          <Route path="/" element={<div className="flex-grow-1"><Home /><Footer /></div>} />
          <Route path="/login" element={<div className="flex-grow-1"><Login /><Footer /></div>} />
          <Route path="/register" element={<div className="flex-grow-1"><Register /><Footer /></div>} />
          <Route path="/about" element={<div className="flex-grow-1"><AboutPage /><Footer /></div>} />
          <Route path="/services" element={<div className="flex-grow-1"><ServicesPage /><Footer /></div>} />
          <Route path="/pricing" element={<div className="flex-grow-1"><PricingPage /><Footer /></div>} />
          <Route path="/contact" element={<div className="flex-grow-1"><ContactPage /><Footer /></div>} />
          <Route path="/admin-login" element={<div className="flex-grow-1"><AdminLogin /><Footer /></div>} />
          
          {/* Dashboard & Portal Layouts with Sidebar (Protected) */}
          <Route
            path="*"
            element={
              <ProtectedRoute>
                <div className="container-fluid flex-grow-1">
                  <div className="row">
                    {/* Left Sidebar Panel */}
                    <div className="col-lg-3 col-xl-2 px-0 d-none d-lg-block">
                      <Sidebar />
                    </div>
                    
                    {/* Right Dynamic Page View */}
                    <div className="col-lg-9 col-xl-10 py-4 px-4 overflow-x-hidden d-flex flex-column min-vh-100">
                      <div className="flex-grow-1">
                        <Routes>
                          <Route path="/dashboard" element={<Dashboard />} />
                          <Route path="/profile" element={<Profile />} />
                          
                          {/* AI Diagnostics Core */}
                          <Route path="/crop-recommendation" element={<CropManagement />} />
                          <Route path="/disease-detection" element={<DiseasePrediction />} />
                          <Route path="/soil-report" element={<Reports />} />
                          <Route path="/fertilizer" element={<Fertilizer />} />
                          <Route path="/market-prices" element={<MarketPrice />} />
                          <Route path="/weather" element={<Weather />} />
                          <Route path="/seasons" element={<Seasons />} />
                          
                          {/* Supplementary Pages */}
                          <Route path="/ai-assistant" element={<AiAssistant />} />
                          <Route path="/export-import" element={<ExportImport />} />
                          <Route path="/marketplace" element={<Marketplace />} />
                          <Route path="/transport" element={<Transportation />} />
                          <Route path="/cold-storage" element={<ColdStorage />} />
                          <Route path="/banking" element={<BankingSchemes />} />
                          <Route path="/schemes" element={<BankingSchemes />} />
                          <Route path="/banking-schemes" element={<BankingSchemes />} />
                          <Route path="/news" element={<News />} />
                          <Route path="/digital-twin" element={<DigitalTwin />} />
                          <Route path="/calendar" element={<FarmingCalendar />} />
                          
                          {/* Management Portals */}
                          <Route path="/farmer-history" element={<FarmerPage />} />
                          <Route path="/admin" element={
                            <ProtectedRoute allowedRoles={['Admin']}>
                              <AdminPanel />
                            </ProtectedRoute>
                          } />
                          
                          {/* 404 Fallback */}
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </div>
                      <Footer />
                    </div>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
        <VoiceFloatingButton />
      </div>
    </Router>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
