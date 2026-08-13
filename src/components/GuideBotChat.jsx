import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, HelpCircle, RefreshCw, X } from 'lucide-react';

export default function GuideBotChat({ spot, isModalMode = false, onCloseModal }) {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: `Namaste & Welcome! I am your AI Heritage Assistant for ${spot.name}. Ask me anything about historical stories, ticket rules, best photo spots, dress code, or local legends!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const presetQuestions = [
    `What is the history behind ${spot.name}?`,
    `What is the dress code & entry rules?`,
    `What are the best photo spots?`,
    `Are cameras and lockers available?`,
    `How to book tickets & physical guides?`
  ];

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    // Simulate AI response synthesis
    setTimeout(() => {
      let botResponse = `Here is what I found regarding ${spot.name}: `;
      const queryLower = text.toLowerCase();

      if (queryLower.includes('history') || queryLower.includes('story') || queryLower.includes('built')) {
        botResponse = `${spot.name} was commissioned with immense architectural precision. ${spot.multilingual?.en?.history || spot.multilingual?.en?.overview}`;
      } else if (queryLower.includes('dress') || queryLower.includes('rules') || queryLower.includes('timing')) {
        botResponse = `Timings: ${spot.multilingual?.en?.rules?.timings}. Dress Code: ${spot.multilingual?.en?.rules?.dressCode}. Prohibited Items: ${spot.multilingual?.en?.rules?.prohibitedItems}.`;
      } else if (queryLower.includes('photo') || queryLower.includes('picture')) {
        botResponse = `Best photo point: ${spot.vrHotspots?.[0]?.title || 'Main Gateway Courtyard'}. Early morning sunrise (6:00 AM) provides optimal lighting with minimal crowds!`;
      } else if (queryLower.includes('camera') || queryLower.includes('locker')) {
        botResponse = `Cloakroom / Locker facilities are available at the main security gates. Cell phones are allowed in outer courtyards, but photography is restricted inside inner sanctums.`;
      } else if (queryLower.includes('ticket') || queryLower.includes('guide')) {
        botResponse = `You can book verified local human guides directly from our 'Verified Guides' tab (Rates: ₹600-800/hr) or purchase monument tickets using the 'Book Tickets' button with 100% itemized pricing transparency!`;
      } else {
        botResponse = `${spot.name} in ${spot.location} is a landmark of immense cultural significance. ${spot.multilingual?.en?.overview} Feel free to ask more specific questions about entry timings, guides, or transport!`;
      }

      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: botResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  const containerClasses = isModalMode
    ? "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
    : "glass-card p-6 border-purple-500/30";

  return (
    <div className={containerClasses}>
      <div className={`w-full ${isModalMode ? 'max-w-2xl bg-slate-900 border border-purple-500/40 rounded-2xl overflow-hidden shadow-2xl' : ''}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg text-white">GuideBot AI Assistant</h3>
                <span className="bg-purple-500/20 text-purple-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-purple-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-purple-400" /> Active Spot: {spot.name}
                </span>
              </div>
              <p className="text-xs text-slate-400">Instant Q&A for history, rules, photo spots & local customs</p>
            </div>
          </div>

          {isModalMode && (
            <button onClick={onCloseModal} className="p-1.5 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Chat History Box */}
        <div className="p-4 h-80 overflow-y-auto space-y-3 bg-slate-950/50">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className="w-7 h-7 rounded-lg bg-purple-900/60 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-md p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                  : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'
              }`}>
                <p>{m.text}</p>
                <div className={`text-[10px] mt-1 text-right ${m.sender === 'user' ? 'text-slate-900/70' : 'text-slate-400'}`}>
                  {m.timestamp}
                </div>
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-purple-400 bg-purple-950/40 border border-purple-800/40 p-2.5 rounded-xl w-max">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>GuideBot AI is analyzing historical archives...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Prompt Chips */}
        <div className="p-3 bg-slate-900/80 border-t border-slate-800 overflow-x-auto flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-purple-400 shrink-0" />
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-purple-900/40 border border-slate-700 hover:border-purple-500/40 rounded-full text-xs text-slate-300 whitespace-nowrap transition-all"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            placeholder={`Ask GuideBot anything about ${spot.name}...`}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-all"
          />
          <button
            onClick={() => handleSend()}
            className="p-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-md shadow-purple-600/30"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
