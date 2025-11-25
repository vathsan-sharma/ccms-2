import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface Message {
  id: number;
  text: string | React.ReactNode;
  sender: 'user' | 'bot';
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Hello! I'm the CCMS virtual assistant. I can help with service details, compliance info, or pricing queries. How can I assist you today?", 
      sender: 'bot' 
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const generateResponse = (text: string): string | React.ReactNode => {
    const lowerText = text.toLowerCase();
    
    // Services
    if (lowerText.includes('service') || lowerText.includes('offer') || lowerText.includes('what do you do')) {
      return (
        <span>
          We specialize in high-performance BPO solutions:
          <ul className="list-disc pl-4 mt-2 space-y-1">
            <li>Strategic RPO (Recruitment)</li>
            <li>Healthcare RCM</li>
            <li>Insurance Operations</li>
            <li>Digital Acceleration</li>
            <li>Enterprise IT</li>
          </ul>
        </span>
      );
    }
    
    // Contact / Location
    if (lowerText.includes('contact') || lowerText.includes('email') || lowerText.includes('phone') || lowerText.includes('reach')) {
      return "You can email us at info@ccmsltd.com or call +94 77 123 4567. Our Global HQ is in Kandy, Sri Lanka, with hubs in London and NYC.";
    }

    // Pricing / Cost
    if (lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('rate') || lowerText.includes('expensive')) {
      return "Our clients typically see a 40-60% reduction in operational costs. Since we build bespoke teams, pricing varies by role and scale. Would you like to schedule a free operational audit?";
    }

    // Security / Compliance
    if (lowerText.includes('security') || lowerText.includes('compliance') || lowerText.includes('iso') || lowerText.includes('hipaa') || lowerText.includes('safe')) {
      return "Security is our priority. We are ISO 27001 certified, HIPAA compliant for healthcare, and fully GDPR ready. We operate in zero-trust environments.";
    }

    // Jobs / Careers
    if (lowerText.includes('job') || lowerText.includes('career') || lowerText.includes('hiring') || lowerText.includes('work for')) {
      return "We are always looking for top talent! Please check our Careers page to view open strategic positions.";
    }

    // RPO specific
    if (lowerText.includes('rpo') || lowerText.includes('recruit')) {
      return "Our RPO division handles end-to-end sourcing, screening, and onboarding, often reducing time-to-fill by 40%.";
    }

    // Default
    return "I can help with services, operational security, locations, or contact info. For complex strategic queries, I recommend booking a consultation.";
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Simulate thinking delay
    setTimeout(() => {
      const botResponse = generateResponse(userMsg.text as string);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
    }, 800);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-300 hover:scale-110 focus:outline-none ${
            isOpen ? 'bg-slate-800 rotate-90' : 'bg-blue-600 hover:bg-blue-700'
        }`}
        aria-label="Toggle Support Chat"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-24 right-6 z-[60] w-[90vw] md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 origin-bottom-right ${
            isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none'
        }`}
        style={{ maxHeight: '600px', height: '70vh' }}
      >
        {/* Header */}
        <div className="bg-slate-900 p-4 flex items-center justify-between text-white shadow-md">
            <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                   <Bot size={18} />
                </div>
                <div>
                    <div className="font-bold text-sm">CCMS Support AI</div>
                    <div className="flex items-center text-[10px] text-blue-200">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse mr-1"></span> Online
                    </div>
                </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={18} />
            </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-thin scrollbar-thumb-slate-200">
            {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        msg.sender === 'user' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
                    }`}>
                        {msg.text}
                    </div>
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, pricing..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all text-slate-800 placeholder:text-slate-400"
            />
            <button 
                type="submit" 
                disabled={!input.trim()}
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
                <Send size={16} className={input.trim() ? 'ml-0.5' : ''} />
            </button>
        </form>
      </div>
    </>
  );
};