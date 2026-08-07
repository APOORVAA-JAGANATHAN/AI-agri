import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mic, MicOff } from 'lucide-react';
import api from '../services/api';

const VoiceFloatingButton = () => {
  const { language } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [aiSpeech, setAiSpeech] = useState('');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;

      const langMapping = {
        en: 'en-US',
        ta: 'ta-IN',
        hi: 'hi-IN',
        te: 'te-IN',
        ml: 'ml-IN',
        kn: 'kn-IN'
      };
      rec.lang = langMapping[language] || 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        setAiSpeech('Listening...');
      };

      rec.onresult = async (event) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        setAiSpeech(`Heard: "${transcript}"`);
        
        try {
          // 1. Post speech text to Voice Navigation Parser
          const res = await api.post('/reports/voice', { text: transcript, language });
          if (res.success) {
            // Speak reply
            speak(res.replyText);

            if (res.action === 'navigate' && res.route) {
              setTimeout(() => {
                navigate(res.route);
                setAiSpeech('');
              }, 1500);
              return;
            }
          }

          // 2. If no navigation matches, post to Chatbot for agricultural reply!
          const chatRes = await api.post('/reports/chatbot', { message: transcript, language });
          if (chatRes.success) {
            speak(chatRes.reply);
            setAiSpeech(chatRes.reply);
          }
        } catch (err) {
          console.error(err);
          setAiSpeech('Error understanding.');
        }
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, [language, navigate]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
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

  const handleMicClick = () => {
    if (!recognition) {
      alert('Speech recognition is not supported on this browser.');
      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      // AI initiates welcoming voice
      let welcomeMsg = 'Hello, how can I help you with farming today?';
      if (language === 'ta') welcomeMsg = 'வணக்கம், இன்று நான் உங்களுக்கு விவசாயத்தில் எவ்வாறு உதவலாம்?';
      else if (language === 'hi') welcomeMsg = 'नमस्ते, आज मैं खेती में आपकी क्या मदद कर सकता हूँ?';
      else if (language === 'te') welcomeMsg = 'నమస్కారం, ఈ రోజు నేను మీకు వ్యవసాయంలో ఎలా సహాయపడగలను?';
      else if (language === 'ml') welcomeMsg = 'നമസ്കാരം, ഇന്ന് ഞാൻ കൃഷിയിൽ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?';
      else if (language === 'kn') welcomeMsg = 'ನಮಸ್ಕಾರ, ಇಂದು ನಾನು ನಿಮಗೆ ಬೇಸಾಯದಲ್ಲಿ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?';

      speak(welcomeMsg);
      setAiSpeech(welcomeMsg);

      setTimeout(() => {
        try {
          recognition.start();
        } catch (e) {
          console.error(e);
        }
      }, 2500); // Wait for welcome message to end
    }
  };

  if (location.pathname === '/ai-assistant') {
    return null;
  }

  return (
    <div className="position-fixed bottom-0 end-0 m-4 z-3 d-flex align-items-center gap-2">
      {aiSpeech && (
        <div className="glass-panel p-2 rounded-4 shadow-lg text-truncate" style={{ maxWidth: '280px', fontSize: '12px', background: 'rgba(7,15,13,0.9)', color: '#ffffff' }}>
          {aiSpeech}
        </div>
      )}
      
      <button 
        onClick={handleMicClick}
        className={`btn rounded-circle d-flex align-items-center justify-content-center shadow-lg ${isListening ? 'btn-danger voice-pulse' : 'btn-success'}`}
        style={{ width: '56px', height: '56px', border: '2px solid rgba(255,255,255,0.15)' }}
      >
        {isListening ? <MicOff size={24} /> : <Mic size={24} />}
      </button>
    </div>
  );
};

export default VoiceFloatingButton;
