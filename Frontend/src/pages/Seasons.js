import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Sprout, SunDim, HelpCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';
import Loading from '../components/Loading';

const Seasons = () => {
  const { language, t } = useAuth();
  const [seasons, setSeasons] = useState([]);
  const [activeSeason, setActiveSeason] = useState(null);
  const [loading, setLoading] = useState(true);

  // Vocabulary for labels matching regional selections
  const labels = {
    en: {
      title: 'Multilingual Crop Seasons Advisor',
      subtitle: 'Identify sowing windows, weather alerts, and crop combinations.',
      sowing: 'Sowing Interval',
      harvesting: 'Harvesting Interval',
      crops: 'Suitable Crops',
      weather: 'Weather Condition',
      tips: 'AI Cultivation Tips'
    },
    ta: {
      title: 'பல்லூடக பயிர் பருவங்கள் வழிகாட்டி',
      subtitle: 'விதைப்பு காலங்கள், வானிலை எச்சரிக்கைகள் மற்றும் பயிர் தேர்வுகளை கண்டறியவும்.',
      sowing: 'விதைப்பு காலம்',
      harvesting: 'அறுவடை காலம்',
      crops: 'ஏற்ற பயிர்கள்',
      weather: 'வானிலை நிலைமை',
      tips: 'AI சாகுபடி குறிப்புகள்'
    },
    hi: {
      title: 'बहुभाषी फसल मौसम सलाहकार',
      subtitle: 'बुवाई के समय, मौसम अलर्ट और फसल चयन की पहचान करें।',
      sowing: 'बुवाई की अवधि',
      harvesting: 'कटाई की अवधि',
      crops: 'उपयुक्त फसलें',
      weather: 'मौसम की स्थिति',
      tips: 'AI खेती के सुझाव'
    },
    te: {
      title: 'బహుభాషా పంట కాలాల సలహాదారు',
      subtitle: 'విత్తే సమయాలు, వాతావరణ హెచ్చరికలు మరియు పంట ఎంపికలను గుర్తించండి.',
      sowing: 'విత్తే కాలం',
      harvesting: 'కోత కాలం',
      crops: 'అనుకూలమైన పంటలు',
      weather: 'వాతావరణ పరిస్థితి',
      tips: 'AI సాగు చిట్కాలు'
    },
    ml: {
      title: 'ബഹുഭാഷാ വിള സീസൺ ഉപദേശകൻ',
      subtitle: 'വിത്ത് ഇറക്കുന്ന സമയം, കാലാവസ്ഥാ മുന്നറിയിപ്പുകൾ, അനുയോജ്യമായ വിളകൾ എന്നിവ കണ്ടെത്തുക.',
      sowing: 'വിത്ത് വിതയ്ക്കുന്ന സമയം',
      harvesting: 'വിളവെടുപ്പ് സമയം',
      crops: 'അനുയോജ്യമായ വിളകൾ',
      weather: 'കാലാവസ്ഥാ അവസ്ഥ',
      tips: 'AI കൃഷി നിർദ്ദേശങ്ങൾ'
    },
    kn: {
      title: 'ಬಹುಭಾಷಾ ಬೆಳೆ ಹಂಗಾಮು ಸಲಹೆಗಾರ',
      subtitle: 'ಬಿತ್ತನೆ ಅವಧಿ, ಹವಾಮಾನ ಮುನ್ನೆಚ್ಚರಿಕೆ ಮತ್ತು ಬೆಳೆ ಆಯ್ಕೆಗಳನ್ನು ಗುರುತಿಸಿ.',
      sowing: 'ಬಿತ್ತನೆ ಅವಧಿ',
      harvesting: 'ಕಟಾವು ಅವಧಿ',
      crops: 'ಸೂಕ್ತ ಬೆಳೆಗಳು',
      weather: 'ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿ',
      tips: 'AI ಬೇಸಾಯದ ಸಲಹೆಗಳು'
    }
  };

  const activeLabels = labels[language] || labels.en;

  useEffect(() => {
    const fetchSeasons = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/crops/seasons?lang=${language}`);
        if (res.success) {
          setSeasons(res.seasons);
          if (res.seasons.length > 0) {
            setActiveSeason(res.seasons[0]);
          }
        }
      } catch (err) {
        console.error('Error fetching multilingual seasons: ', err);
      }
      setLoading(false);
    };

    fetchSeasons();
  }, [language]);

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center gap-2 mb-2">
        <Calendar size={32} className="text-success animate-pulse" />
        <h2 className="fw-bold text-white m-0">{activeLabels.title}</h2>
      </div>
      <p className="text-secondary small mb-4">{activeLabels.subtitle}</p>

      {/* Season Cards Grid */}
      <div className="row g-3 mb-4">
        {seasons.map(s => (
          <div key={s.id} className="col-sm-6 col-lg-3">
            <div 
              onClick={() => setActiveSeason(s)}
              className={`glass-panel p-4 text-center cursor-pointer glass-panel-hover h-100 ${activeSeason && activeSeason.id === s.id ? 'border-success bg-success bg-opacity-5' : 'border-secondary border-opacity-10'}`}
              style={{ cursor: 'pointer' }}
            >
              <h5 className="text-white fw-bold mb-2">{s.name}</h5>
              <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 px-3 py-1 rounded-pill" style={{ fontSize: '11px' }}>
                {s.sowing_period}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Active Season Detail View */}
      {activeSeason ? (
        <div className="glass-panel p-4 border-success border-opacity-20 floating-scene">
          <div className="d-flex justify-content-between align-items-start border-bottom border-secondary border-opacity-10 pb-3 mb-4">
            <div>
              <span className="badge bg-success bg-opacity-20 text-success border border-success border-opacity-25 font-monospace mb-2 text-uppercase" style={{ fontSize: '10px' }}>
                Active Season Profile
              </span>
              <h3 className="fw-bold text-white mb-0">{activeSeason.name}</h3>
            </div>
            <div className="text-end">
              <span className="text-success fw-bold d-block">{activeSeason.sowing_period}</span>
              <small className="text-secondary" style={{ fontSize: '11px' }}>Recommended sowing time</small>
            </div>
          </div>

          <div className="row g-4">
            {/* Sowing and Harvesting info */}
            <div className="col-md-6">
              <div className="p-3 rounded-4 bg-dark bg-opacity-35 mb-3" style={{ border: '1px solid var(--panel-border)' }}>
                <div className="d-flex align-items-center gap-2 mb-2 text-success">
                  <Calendar size={18} />
                  <span className="fw-bold small">{activeLabels.sowing}</span>
                </div>
                <span className="text-white fw-semibold">{activeSeason.sowing_period}</span>
              </div>

              <div className="p-3 rounded-4 bg-dark bg-opacity-35" style={{ border: '1px solid var(--panel-border)' }}>
                <div className="d-flex align-items-center gap-2 mb-2 text-success">
                  <Calendar size={18} />
                  <span className="fw-bold small">{activeLabels.harvesting}</span>
                </div>
                <span className="text-white fw-semibold">{activeSeason.harvesting_period}</span>
              </div>
            </div>

            {/* Weather & Climate details */}
            <div className="col-md-6">
              <div className="p-3 rounded-4 bg-dark bg-opacity-35 h-100" style={{ border: '1px solid var(--panel-border)' }}>
                <div className="d-flex align-items-center gap-2 mb-2 text-success">
                  <SunDim size={18} />
                  <span className="fw-bold small">{activeLabels.weather}</span>
                </div>
                <p className="text-white mb-0 small">{activeSeason.weather_conditions}</p>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-1">
            {/* Suitable crops */}
            <div className="col-md-6">
              <div className="p-3 rounded-4 bg-dark bg-opacity-35 h-100" style={{ border: '1px solid var(--panel-border)' }}>
                <div className="d-flex align-items-center gap-2 mb-3 text-success">
                  <Sprout size={18} />
                  <span className="fw-bold small">{activeLabels.crops}</span>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {activeSeason.suitable_crops.split(',').map((crop, i) => (
                    <span key={i} className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 px-3 py-2 rounded-pill font-semibold">
                      {crop.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AI cultivating tips */}
            <div className="col-md-6">
              <div className="p-3 rounded-4 bg-success bg-opacity-5 h-100" style={{ border: '1px solid rgba(16,185,129,0.15)' }}>
                <div className="d-flex align-items-center gap-2 mb-2 text-success">
                  <CheckCircle size={18} />
                  <span className="fw-bold small">{activeLabels.tips}</span>
                </div>
                <p className="text-white small mb-0">{activeSeason.farming_tips}</p>
              </div>
            </div>
          </div>

        </div>
      ) : (
        <div className="glass-panel p-5 text-center text-secondary">
          <HelpCircle size={48} className="mb-2" />
          <h5>Select an agricultural season above to view detailed guides.</h5>
        </div>
      )}
    </div>
  );
};

export default Seasons;
