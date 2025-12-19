
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Activity, Bot, Info, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../types';
import { getHealthAssistantResponse } from '../services/gemini';

const HealthAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: "Hello! I'm your MediPulse AI Health Assistant. I can help you understand your test results, wellness metrics, or provide general health tips. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Basic context for the AI
    const context = "User's current heart rate is 72 bpm, blood pressure is 120/80. Latest blood work shows high Vitamin D needs.";
    
    const responseText = await getHealthAssistantResponse(input, context);
    
    const aiMsg: ChatMessage = {
      role: 'model',
      content: responseText || "I'm having some trouble responding right now.",
      timestamp: new Date()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiMsg]);
  };

  return (
    <div className="h-[calc(100vh-180px)] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden animate-in zoom-in-95 duration-300">
      {/* Chat Header */}
      <header className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
            <Bot size={24} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              Health AI Assistant
              <span className="bg-blue-100 text-blue-600 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">BETA</span>
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Always ready to help
            </p>
          </div>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setMessages([messages[0]])} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all" title="Clear Chat">
            <RefreshCw size={18} />
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
            <Info size={18} />
          </button>
        </div>
      </header>

      {/* Warning Banner */}
      <div className="px-4 py-2 bg-amber-50 border-b border-amber-100 flex items-center gap-2 text-[11px] text-amber-700 font-medium">
        <Sparkles size={14} className="text-amber-500" />
        AI provides info only. Not a medical substitute. In emergencies, call 911 immediately.
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6"
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-blue-600 text-white'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
              }`}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                <p className={`text-[10px] mt-2 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[70%]">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none border border-slate-200">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <footer className="p-4 border-t border-slate-100 bg-white">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <div className="relative flex-1">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything about your health data..."
              className="w-full pl-4 pr-12 py-3 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-4 mt-3">
          <button 
            onClick={() => setInput("What's my latest heart rate?")}
            className="text-[10px] bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-slate-500 hover:bg-slate-100 transition-all"
          >
            "What's my heart rate?"
          </button>
          <button 
             onClick={() => setInput("Summarize my wellness report")}
            className="text-[10px] bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-slate-500 hover:bg-slate-100 transition-all"
          >
            "Summarize my report"
          </button>
          <button 
             onClick={() => setInput("How to improve my sleep?")}
            className="text-[10px] bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-slate-500 hover:bg-slate-100 transition-all"
          >
            "Tips for better sleep"
          </button>
        </div>
      </footer>
    </div>
  );
};

export default HealthAssistant;
