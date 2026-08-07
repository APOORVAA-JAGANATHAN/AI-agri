import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Globe, Plane, ShieldCheck, DollarSign, HelpCircle } from 'lucide-react';
import cropService from '../services/cropService';
import Loading from '../components/Loading';

const ExportImport = () => {
  const { t } = useAuth();
  const [exportsList, setExportsList] = useState([]);
  const [importsList, setImportsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdvisory = async () => {
      try {
        const exp = await cropService.getExports();
        if (exp.success) setExportsList(exp.exports);

        const imp = await cropService.getImports();
        if (imp.success) setImportsList(imp.imports);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };

    fetchAdvisory();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-4">
        <Globe size={32} className="text-success" />
        <h2 className="fw-bold text-white m-0">Global Export & Import Advisor</h2>
      </div>

      <div className="row g-4 mb-5">
        {/* Export Opportunities */}
        <div className="col-lg-8">
          <div className="glass-panel p-4 h-100">
            <h4 className="fw-bold text-white mb-4">Export Demand Profiles (Tamil Nadu Hubs)</h4>
            <div className="row g-3">
              {exportsList.map(item => (
                <div key={item.id} className="col-md-6">
                  <div className="glass-panel p-3 h-100 border-secondary border-opacity-10 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="text-white fw-bold mb-0">{item.crop_name}</h5>
                      <span className="badge bg-success bg-opacity-10 text-success">{item.demand_level} Demand</span>
                    </div>
                    <div className="text-secondary small mb-3">Destination: <strong>{item.country}</strong></div>
                    
                    <div className="p-2 rounded-3 mb-3 bg-dark bg-opacity-40" style={{ fontSize: '12px' }}>
                      <div className="d-flex justify-content-between text-secondary">
                        <span>Expected Profit/Acre:</span>
                        <span className="text-success fw-bold">₹{Number(item.expected_profit).toLocaleString()}</span>
                      </div>
                      <div className="d-flex justify-content-between text-secondary mt-1">
                        <span>Preferred Logistics:</span>
                        <span className="text-white">{item.shipping_method}</span>
                      </div>
                      <div className="d-flex justify-content-between text-secondary mt-1">
                        <span>Port Depot:</span>
                        <span className="text-white">{item.port}</span>
                      </div>
                    </div>

                    <div className="mb-2" style={{ fontSize: '11px' }}>
                      <div className="text-success fw-bold">Certifications Required:</div>
                      <span className="text-secondary">{item.certs_required}</span>
                    </div>

                    <div className="mb-3" style={{ fontSize: '11px' }}>
                      <div className="text-success fw-bold">Documentation Checklist:</div>
                      <span className="text-secondary">{item.documentation}</span>
                    </div>

                    <div className="mt-auto pt-2 border-top border-secondary border-opacity-10" style={{ fontSize: '10px' }}>
                      <span className="text-success fw-bold">Government Subsidy support: </span>
                      <span className="text-secondary">{item.subsidies}</span>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Import Dependency & Risk assessment */}
        <div className="col-lg-4">
          <div className="glass-panel p-4 h-100">
            <h4 className="fw-bold text-white mb-4">Import Risk & Alternatives</h4>
            
            <div className="mb-4">
              <h6 className="text-warning fw-bold mb-2">Import Dependencies for Commodities:</h6>
              {importsList.map(item => (
                <div key={item.id} className="p-3 mb-2 rounded-3 border border-secondary border-opacity-10" style={{ background: 'rgba(245,158,11,0.02)' }}>
                  <div className="d-flex justify-content-between text-white fw-bold" style={{ fontSize: '14px' }}>
                    <span>{item.crop_name}</span>
                    <span className="text-warning">{item.volume.toLocaleString()} Tons</span>
                  </div>
                  <small className="text-secondary d-block">Origin country: {item.country}</small>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-4 border border-secondary border-opacity-10" style={{ background: 'rgba(0,0,0,0.15)' }}>
              <h6 className="text-white fw-bold mb-2">Market Risk & Certification Tips</h6>
              <p className="text-secondary small mb-2">
                1. Make sure to register with APEDA or Spices Board before initiating shipment documentation.
              </p>
              <p className="text-secondary small mb-2">
                2. Test residue parameters at NABL accredited labs to prevent custom delays in destinations (EU/USA).
              </p>
              <p className="text-secondary small mb-0">
                3. Utilize cold chains for perishable bananas moving via reefers through Thoothukudi VOC Port.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportImport;
