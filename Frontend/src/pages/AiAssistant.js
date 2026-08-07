import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, Mic, MicOff, Paperclip, CheckCircle } from 'lucide-react';
import predictionService from '../services/predictionService';

const AiAssistant = () => {
  const { language } = useAuth();
  
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! I am your AI Agriculture Assistant. Ask me about soil health, fertilizer dosage, crop prices, government schemes, or organic farming.', sender: 'AI', time: '10:00 AM' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom on new messages
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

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
      };

      rec.onresult = (event) => {
        const text = event.results[0][0].transcript;
        setInputText(text);
        setIsListening(false);
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    }
  }, [language]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() && !attachedFile) return;

    const userMsg = inputText.trim() || `Uploaded document: ${attachedFile.name}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const imageUrl = attachedFile && attachedFile.type.startsWith('image/') ? URL.createObjectURL(attachedFile) : null;
    
    setMessages(prev => [...prev, { 
      id: prev.length + 1, 
      text: userMsg, 
      sender: 'User', 
      time: timestamp,
      image: imageUrl
    }]);
    
    const fileToSend = attachedFile;
    setInputText('');
    setAttachedFile(null);
    setLoading(true);

    try {
      let messageToSend = userMsg;
      if (fileToSend) {
        messageToSend = `[File Uploaded: ${fileToSend.name}] ${userMsg}`;
      }
      const res = await predictionService.chatbotChat(messageToSend, 'session-1', language);
      if (res.success) {
        let replyText = res.reply;
        setMessages(prev => [...prev, { id: prev.length + 1, text: replyText, sender: 'AI', time: timestamp }]);
        
        // Optionally speak the reply back
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel(); // Prevent queue locks
          const utterance = new SpeechSynthesisUtterance(replyText);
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
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const toggleMic = () => {
    if (!recognition) {
      alert('Speech Recognition is not supported by your browser.');
      return;
    }
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachedFile(file);
    }
  };

  return (
    <div className="container py-4" style={{ height: 'calc(100vh - 120px)' }}>
      <div className="glass-panel p-4 h-100 d-flex flex-column border-success border-opacity-25">
        
        {/* Chatbot Header */}
        <div className="border-bottom border-secondary border-opacity-10 pb-3 mb-3">
          <h5 className="fw-bold text-white mb-0">24/7 AI Agriculture Assistant</h5>
        </div>

        {/* Messages list area */}
        <div className="flex-grow-1 overflow-y-auto mb-3 pe-2" style={{ maxHeight: 'calc(100% - 150px)' }}>
          {messages.map(m => (
            <div key={m.id} className={`d-flex ${m.sender === 'User' ? 'justify-content-end' : 'justify-content-start'} mb-3`}>
              <div 
                className="p-3 rounded-4" 
                style={{ 
                  maxWidth: '75%', 
                  background: m.sender === 'User' ? 'linear-gradient(135deg, var(--accent-color), var(--accent-hover))' : 'var(--panel-bg)',
                  border: m.sender === 'User' ? 'none' : '1px solid var(--panel-border)',
                  color: m.sender === 'User' ? '#ffffff' : 'var(--text-primary)'
                }}
              >
                {m.image && (
                  <img src={m.image} alt="Uploaded attachment" className="img-fluid rounded-3 mb-2 d-block" style={{ maxHeight: '180px', objectFit: 'cover' }} />
                )}
                <div style={{ fontSize: '15px', whiteSpace: 'pre-line' }}>{m.text}</div>
                <small className="text-secondary d-block text-end mt-1" style={{ fontSize: '10px', color: m.sender === 'User' ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)' }}>{m.time}</small>
              </div>
            </div>
          ))}

          {loading && (
            <div className="d-flex justify-content-start mb-3">
              <div className="p-3 rounded-4 glass-panel border-secondary border-opacity-10 d-flex align-items-center gap-2">
                <span className="spinner-border spinner-border-sm text-success" role="status"></span>
                <span className="text-secondary small">AI is thinking...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* Input Bar Form */}
        <form onSubmit={handleSend} className="mt-auto">
          {attachedFile && (
            <div className="d-flex align-items-center gap-1 text-success mb-2 small glass-panel p-2 rounded-3 w-fit" style={{ background: 'rgba(16,185,129,0.05)', width: 'fit-content' }}>
              <CheckCircle size={14} />
              <span>Doc Attached: {attachedFile.name}</span>
            </div>
          )}

          <div className="input-group glass-panel p-1 rounded-pill align-items-center" style={{ border: '1px solid var(--panel-border)', background: 'var(--input-bg)' }}>
            {/* Attachment Button */}
            <div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="d-none" 
                accept="image/*,.pdf,.doc,.docx,.txt"
              />
              <button 
                type="button" 
                onClick={() => fileInputRef.current.click()} 
                className="btn btn-link text-success p-2 rounded-circle shadow-none" 
                style={{ border: 'none' }}
              >
                <Paperclip size={20} />
              </button>
            </div>

            {/* Input field */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="form-control bg-transparent border-0 shadow-none px-3 py-2"
              placeholder={language === 'ta' ? 'இங்கு கேளுங்கள்...' : 'Ask about organic farming, loans, pricing...'}
              style={{ color: 'var(--text-primary)', outline: 'none' }}
            />

            {/* Mic Toggle */}
            <button
              type="button"
              onClick={toggleMic}
              className={`btn rounded-circle p-2 d-flex align-items-center justify-content-center me-1 ${isListening ? 'btn-danger text-white animate-pulse' : 'btn-link text-success'}`}
              style={{ width: '40px', height: '40px', border: 'none' }}
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>

            {/* Send Button */}
            <button type="submit" className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-flex align-items-center gap-1">
              <span>Send</span>
              <Send size={16} />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default AiAssistant;
