import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sun, Moon, Mic, MicOff, Globe, LogIn, LogOut } from 'lucide-react';
import predictionService from '../services/predictionService';

const Navbar = () => {
  const { user, logout, darkMode, toggleDarkMode, language, changeLanguage, t } = useAuth();
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [voiceTooltip, setVoiceTooltip] = useState('');

  // Setup Web Speech API Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      // Set language code based on application selection
      const langMapping = {
        en: 'en-US', ta: 'ta-IN', hi: 'hi-IN', te: 'te-IN',
        ml: 'ml-IN', kn: 'kn-IN', mr: 'mr-IN', bn: 'bn-IN',
        gu: 'gu-IN', pa: 'pa-IN', ur: 'ur-PK', or: 'or-IN', as: 'as-IN'
      };
      rec.lang = langMapping[language] || 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        setVoiceTooltip('Listening...');
        speakText(language === 'ta' ? 'நான் கேட்கிறேன், சொல்லுங்கள்.' : 'Listening, please speak.');
      };

      rec.onresult = async (event) => {
        const text = event.results[0][0].transcript;
        setVoiceTooltip(`Speech: "${text}"`);
        setIsListening(false);

        try {
          // Process voice text on backend NLP router
          const res = await predictionService.voiceCommand(text, language);
          if (res.success) {
            // Speak back the response
            speakText(res.replyText);
            // If navigation action returned, route user
            if (res.action === 'navigate' && res.route) {
              setTimeout(() => {
                navigate(res.route);
              }, 1200);
            }
          }
        } catch (err) {
          console.error(err);
        }
      };

      rec.onerror = (e) => {
        console.error(e);
        setIsListening(false);
        setVoiceTooltip('Error listening.');
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, [language, navigate]);

  const toggleListening = () => {
    if (!recognition) {
      alert('Speech Recognition is not supported by your browser. Please use Google Chrome or Microsoft Edge.');
      return;
    }
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const langMapping = {
        en: 'en-US', ta: 'ta-IN', hi: 'hi-IN', te: 'te-IN',
        ml: 'ml-IN', kn: 'kn-IN', mr: 'mr-IN', bn: 'bn-IN',
        gu: 'gu-IN', pa: 'pa-IN', ur: 'ur-PK', or: 'or-IN', as: 'as-IN'
      };
      utterance.lang = langMapping[language] || 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg glass-navbar px-3">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span className="logo-text fs-4 fw-bold" style={{ color: 'var(--accent-color)' }}>
            {t('title')}
          </span>
        </Link>

        {/* Global News Ticker placeholder */}
        <div className="d-none d-md-flex align-items-center mx-4 flex-grow-1" style={{ maxWidth: '400px' }}>
          <span className="badge bg-success me-2">{t('news')}</span>
          <small className="text-secondary text-truncate">
            {language === 'ta' ? 'நுண்ணீர் பாசன மானியத் திட்டம் 2026 துவங்கப்பட்டுள்ளது.' : 'Unified Crop Pricing reports refreshed for Tamil Nadu Mandis.'}
          </small>
        </div>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ filter: darkMode ? 'invert(1)' : 'none' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="navbar-nav ms-auto align-items-center gap-3 mt-2 mt-lg-0">
            
            {/* Voice AI Trigger Button */}
            <div className="position-relative d-flex align-items-center">
              {voiceTooltip && (
                <div className="position-absolute end-100 me-2 px-2 py-1 glass-panel text-nowrap" style={{ fontSize: '11px', top: '6px' }}>
                  {voiceTooltip}
                </div>
              )}
              <button
                onClick={toggleListening}
                className={`btn rounded-circle p-2 d-flex align-items-center justify-content-center ${isListening ? 'btn-danger mic-btn-pulse' : 'btn-outline-success'}`}
                title={t('voice_assistant')}
                style={{ width: '40px', height: '40px' }}
              >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
            </div>

            {/* Language Selector Dropdown */}
            <div className="dropdown">
              <button
                className="btn btn-outline-success dropdown-toggle d-flex align-items-center gap-1"
                type="button"
                id="langDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <Globe size={18} />
                <span className="d-none d-sm-inline">
                  {language === 'ta' ? 'தமிழ்' : language === 'hi' ? 'हिंदी' : language === 'te' ? 'తెలుగు' : language === 'ml' ? 'മലയാളം' : language === 'kn' ? 'ಕನ್ನಡ' : language === 'mr' ? 'मराठी' : language === 'bn' ? 'বাংলা' : language === 'gu' ? 'ગુજરાતી' : language === 'pa' ? 'ਪੰਜਾਬੀ' : language === 'ur' ? 'اردو' : language === 'or' ? 'ଓଡ଼ିଆ' : language === 'as' ? 'অসমীয়া' : 'English'}
                </span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end glass-panel mt-2 p-1" aria-labelledby="langDropdown" style={{ border: '1px solid var(--panel-border)', maxHeight: '320px', overflowY: 'auto' }}>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('ta')}>தமிழ் (Tamil)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('en')}>English</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('hi')}>हिंदी (Hindi)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('te')}>తెలుగు (Telugu)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('ml')}>മലയാളം (Malayalam)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('kn')}>ಕನ್ನಡ (Kannada)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('mr')}>मराठी (Marathi)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('bn')}>বাংলা (Bengali)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('gu')}>ગુજરાતી (Gujarati)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('pa')}>ਪੰਜਾਬੀ (Punjabi)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('or')}>ଓଡ଼ିଆ (Odia)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('as')}>অসমীয়া (Assamese)</button></li>
                <li><button className="dropdown-item py-2 rounded" onClick={() => changeLanguage('ur')}>اردو (Urdu)</button></li>
              </ul>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="btn btn-outline-success rounded-circle p-2 d-flex align-items-center justify-content-center"
              style={{ width: '40px', height: '40px' }}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* User Auth Portal Actions */}
            {user ? (
              <div className="d-flex align-items-center gap-3">
                <Link to="/profile" className="d-flex align-items-center gap-2 text-decoration-none text-success">
                  <div className="avatar rounded-circle bg-success text-white d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px', fontSize: '14px', fontWeight: 'bold' }}>
                    {user.name.charAt(0)}
                  </div>
                  <span className="d-none d-md-inline fw-semibold text-truncate" style={{ maxWidth: '120px' }}>
                    {user.name}
                  </span>
                </Link>
                <button onClick={logout} className="btn btn-outline-danger p-2 d-flex align-items-center justify-content-center rounded-circle" style={{ width: '40px', height: '40px' }} title={t('logout')}>
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-glass-secondary py-2 px-3 d-flex align-items-center gap-1">
                  <LogIn size={16} />
                  <span>{t('login')}</span>
                </Link>
                <Link to="/register" className="btn btn-glass py-2 px-3">
                  <span>{t('register')}</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
