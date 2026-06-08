import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { VehicleData } from '../types';

interface ChatWidgetProps {
  currentVehicle: VehicleData;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: Date;
}

export function ChatWidget({ currentVehicle }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'agent',
      text: "Hi there! I'm Richard Langridge, your digital support specialist. Let me know if you have questions about this report preview or choosing the right history bundle!",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsgText = inputText.trim();
    const newUserMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputText('');
    setIsTyping(true);

    // Dynamic responsive chatbot auto-answers
    setTimeout(() => {
      let responseText = "Thanks for asking! We cross-pollinate logs over 50 regional registries. Can you clarify how we can assist configured packages better?";
      const lower = userMsgText.toLowerCase();

      if (lower.includes('silverado') || lower.includes('chevrolet') || lower.includes('accident') || lower.includes('damage')) {
        responseText = `Yes, for the ${currentVehicle.year} ${currentVehicle.make} ${currentVehicle.model}, we detected 3 sales history records and 1 front-end accident record on file with grey exterior paint details. Our complete reports package unlocks detailed mechanic logs and structural assessments!`;
      } else if (lower.includes('clean') || lower.includes('title')) {
        responseText = `This vehicle currently checks out with a Safe DMV Clean Title status in our US centralized title registry database, meaning it is safe from salvage, lemon boundaries, or fire flood classifications!`;
      } else if (lower.includes('discount') || lower.includes('cheaper') || lower.includes('coupon')) {
        responseText = `Our '5 Reports' bundle currently has a massive pre-applied 40% discount, bringing the price down to just $12.00 per report! It's our most popular choice.`;
      } else if (lower.includes('refund') || lower.includes('guarantee')) {
        responseText = `We offer a 100% money-back satisfaction guarantee. If the report database does not contain files for your prospective vehicle, we'll refund you immediately.`;
      } else if (lower.includes('carfax') || lower.includes('cheaper')) {
        responseText = `Our single report is 56% cheaper than Carfax, while checking the exact same state databases and salvage auctions!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `agent-${Date.now()}`,
          sender: 'agent',
          text: responseText,
          timestamp: new Date()
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  const handleSuggestedAsk = (text: string) => {
    setInputText(text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans" id="richard-chat-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="w-80 sm:w-96 h-[480px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-blue-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=128"
                    alt="Richard Langridge"
                    className="w-10 h-10 rounded-full object-cover border border-white/25"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white"></span>
                </div>
                <div>
                  <h4 className="text-sm font-bold font-display">Richard Langridge</h4>
                  <span className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold flex items-center gap-0.5">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" /> Lead Report Specialist
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-all cursor-pointer"
                id="close-chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-gray-50/50">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs font-medium leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-blue-900 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-100 shadow-xs rounded-bl-none'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 border border-gray-100 shadow-xs rounded-2xl rounded-bl-none px-4 py-3 text-xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions list */}
            {messages.length === 1 && (
              <div className="px-4 py-2 border-t border-gray-100 bg-white flex flex-wrap gap-1.5">
                {[
                  'Is ' + currentVehicle.make + ' title clean?',
                  'How much is 5 reports?',
                  'What damage was found?'
                ].map((txt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestedAsk(txt)}
                    className="text-[10px] bg-gray-50 hover:bg-blue-50 text-gray-600 hover:text-blue-900 px-2 py-1 rounded-full border border-gray-100 transition-colors text-left font-semibold cursor-pointer"
                  >
                    {txt}
                  </button>
                ))}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask me about this vehicle's report..."
                className="flex-1 bg-gray-50 border border-gray-200 text-xs px-3 py-2 rounded-lg text-gray-950 focus:outline-none focus:border-blue-700 font-medium placeholder-gray-400"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white transition-colors cursor-pointer"
                id="send-chat-btn"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-blue-900 text-white shadow-2xl hover:bg-blue-800 hover:scale-105 active:scale-95 transition-all text-xs font-bold font-sans cursor-pointer group"
        id="chat-toggle-launcher"
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=64"
            alt="Richard"
            className="w-6 h-6 rounded-full object-cover border border-white/25"
            referrerPolicy="no-referrer"
          />
          <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-white"></span>
        </div>
        <div className="text-left leading-tight hidden sm:block">
          <p className="font-extrabold font-display group-hover:underline">Chat with Richard</p>
          <p className="text-[9px] text-blue-200 font-medium">Online assistance</p>
        </div>
        <MessageSquare className="w-4 h-4" />
      </button>
    </div>
  );
}
