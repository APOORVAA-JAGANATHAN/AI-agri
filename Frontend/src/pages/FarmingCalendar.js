import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Sprout, Droplet, Thermometer, ShieldAlert, Volume2 } from 'lucide-react';
import api from '../services/api';
import Loading from '../components/Loading';

const FarmingCalendar = () => {
  const { language, t } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const res = await api.get('/reports/calendar');
        if (res.success) {
          setTasks(res.calendar);
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchCalendar();
  }, []);

  const triggerVoiceReminder = (title) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      let phrase = `Attention: ${title}. Please execute crop task accordingly.`;
      if (language === 'ta') {
        phrase = `கவனிக்கவும்: ${title}. உங்கள் சாகுபடி அட்டவணைப்படி உரிய நடவடிக்கை எடுக்கவும்.`;
      }
      const utterance = new SpeechSynthesisUtterance(phrase);
      const langMapping = {
        en: 'en-US',
        ta: 'ta-IN',
        hi: 'hi-IN',
        te: 'te-IN',
        ml: 'ml-IN',
        kn: 'kn-IN'
      };
      utterance.lang = langMapping[language] || 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="d-flex align-items-center gap-2">
          <Calendar size={32} className="text-success" />
          <h2 className="fw-bold text-white m-0">AI Farming Calendar</h2>
        </div>
        <button 
          onClick={() => triggerVoiceReminder(language === 'ta' ? 'இன்று உரமிடுவதற்கு மிகவும் உகந்த நாளாகும்.' : 'Today is the best day for fertilizer application.')}
          className="btn btn-glass d-flex align-items-center gap-2"
        >
          <Volume2 size={16} />
          <span>Play Voice Reminder</span>
        </button>
      </div>

      <div className="glass-panel p-4">
        <h5 className="fw-bold mb-4 text-white">Your Scheduled Cultivation Logs</h5>
        <div className="position-relative ps-3" style={{ borderLeft: '2px solid rgba(16,185,129,0.1)' }}>
          {tasks.map(task => {
            let taskIcon = <Calendar size={18} />;
            let iconBg = 'bg-success';
            if (task.category === 'Sow') { taskIcon = <Sprout size={18} />; iconBg = 'bg-success'; }
            else if (task.category === 'Irrigate') { taskIcon = <Droplet size={18} />; iconBg = 'bg-info'; }
            else if (task.category === 'Fertilize') { taskIcon = <Thermometer size={18} />; iconBg = 'bg-warning'; }
            else if (task.category === 'Pesticide') { taskIcon = <ShieldAlert size={18} />; iconBg = 'bg-danger'; }

            return (
              <div key={task.id} className="mb-4 position-relative">
                {/* Visual marker dot */}
                <div className={`position-absolute rounded-circle ${iconBg} d-flex align-items-center justify-content-center text-white`} style={{ width: '32px', height: '32px', left: '-32px', top: '2px' }}>
                  {taskIcon}
                </div>
                
                <div className="ms-3 glass-panel p-3 border-secondary border-opacity-10">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-15 font-monospace mb-1 text-uppercase" style={{ fontSize: '9px' }}>
                        {task.category}
                      </span>
                      <h6 className="text-white fw-bold mb-0">{task.title}</h6>
                    </div>
                    <div className="text-end">
                      <span className="text-success fw-bold small">{task.task_date}</span>
                      <button 
                        onClick={() => triggerVoiceReminder(task.title)}
                        className="btn btn-outline-success btn-sm p-1 rounded-circle ms-2"
                        title="Speak Reminder"
                        style={{ border: 'none' }}
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p className="text-secondary small mb-0">{task.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FarmingCalendar;
