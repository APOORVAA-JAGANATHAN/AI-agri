import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Home, LayoutDashboard, Sprout, Scan, FileText, 
  Leaf, TrendingUp, CloudSun, Globe, ShoppingBag, 
  Truck, Warehouse, Landmark, Newspaper, DollarSign, 
  Mail, Settings, Bot, Calendar, Cpu, Award, ShieldCheck
} from 'lucide-react';

const Sidebar = () => {
  const { t, user, language } = useAuth();

  const links = [
    { path: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { path: '/ai-assistant', label: t('ai_assistant'), icon: Bot },
    { path: '/crop-recommendation', label: t('crop_recommend'), icon: Sprout },
    { path: '/disease-detection', label: t('disease_detect'), icon: Scan },
    { path: '/soil-report', label: t('soil_report'), icon: FileText },
    { path: '/fertilizer', label: t('fertilizer_ai'), icon: Leaf },
    { path: '/market-prices', label: t('market_prices'), icon: TrendingUp },
    { path: '/weather', label: t('weather'), icon: CloudSun },
    { path: '/seasons', label: t('crop_seasons'), icon: Calendar },
    { path: '/digital-twin', label: t('digital_twin'), icon: Cpu },
    { path: '/calendar', label: t('calendar'), icon: Calendar },
    { path: '/export-import', label: t('export_import'), icon: Globe },
    { path: '/marketplace', label: t('marketplace'), icon: ShoppingBag },
    { path: '/transport', label: t('transport'), icon: Truck },
    { path: '/cold-storage', label: t('cold_storage'), icon: Warehouse },
    { path: '/banking-schemes', label: language === 'ta' ? 'வங்கி & அரசு திட்டங்கள்' : language === 'hi' ? 'बैंकिंग और योजनाएं' : 'Banking & Govt. Schemes', icon: Landmark },
    { path: '/news', label: t('news'), icon: Newspaper }
  ];

  // Admin link only shown for Admin role
  if (user && user.role === 'Admin') {
    links.push({ path: '/admin', label: t('admin_panel'), icon: Settings });
  }

  return (
    <div className="sidebar-panel h-100 d-flex flex-column">
      <div className="flex-grow-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => 
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span className="sidebar-text">{link.label}</span>
            </NavLink>
          );
        })}
      </div>
      <div className="mt-auto pt-3 border-top border-secondary border-opacity-10">
        <div className="px-3 py-2 glass-panel" style={{ fontSize: '11px', background: 'rgba(16,185,129,0.03)' }}>
          <div className="d-flex align-items-center gap-1 text-success font-monospace mb-1">
            <span className="glow-dot"></span>
            <span>AI Platform Active</span>
          </div>
          <span className="text-secondary text-break" style={{ fontSize: '10px' }}>
            {user ? `${user.role} Portal (${user.district || 'Coimbatore'})` : 'Farmer Portal Active'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
