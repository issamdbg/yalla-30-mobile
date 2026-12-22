import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, User, Bot, Sparkles, ChevronDown, Calendar, Ticket, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getApiBaseUrl } from '../../lib/api';
import { getLocalAssistantReply } from '../../lib/localAssistant';
import { tapFeedback } from '../../lib/haptics';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'bot', text: 'Marhaba! I am your AI Assistant for Morocco 2030. How can I help you plan your World Cup journey today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const apiBaseUrl = getApiBaseUrl();
  const [backendLive, setBackendLive] = useState(Boolean(apiBaseUrl));

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessage: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsTyping(true);
    void tapFeedback('light');

    try {
      const history = messages.map(m => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      }));

      const body = {
        model: 'openai',
        messages: [
          {
            role: 'system',
            content: 'You are the official AI Assistant for the Morocco 2030 FIFA World Cup. ONLY answer questions about the World Cup, tourism in Morocco, stadiums, or tickets. Do not write long paragraphs. Keep your answers straight to the point and enthusiastic.'
          },
          ...history,
          { role: 'user', content: newMessage.text }
        ]
      };

      let finalText = '';

      if (apiBaseUrl) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);
        try {
          const response = await fetch(`${apiBaseUrl}/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: controller.signal
          });

          if (response.ok) {
            const data = await response.json();
            finalText = data?.response || '';
            if (finalText.trim()) setBackendLive(true);
          } else {
            setBackendLive(false);
          }
        } catch (error) {
          setBackendLive(false);
          console.warn('AI backend unreachable, using on-device guide.', error);
        } finally {
          clearTimeout(timeout);
        }
      } else {
        setBackendLive(false);
      }

      if (!finalText.trim()) {
        finalText = getLocalAssistantReply(newMessage.text);
        await new Promise((resolve) => setTimeout(resolve, 350));
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'bot', text: finalText }]);
    } catch {
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'bot', text: getLocalAssistantReply(newMessage.text) }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = [
    { label: 'Buy Tickets', link: '/tickets', icon: <Ticket className="w-3 h-3" /> },
    { label: 'Explore Cities', link: '/tourism', icon: <Map className="w-3 h-3" /> },
    { label: 'Match Schedule', link: '/matches', icon: <Calendar className="w-3 h-3" /> }
  ];

  if (!isOpen) {
    return (
      <button 
        onClick={() => { void tapFeedback('medium'); setIsOpen(true); }}
        className="chat-fab fixed bottom-8 right-8 w-14 h-14 bg-morocco-red text-white flex items-center justify-center rounded-2xl shadow-[0_20px_40px_-10px_rgba(193,39,45,0.4)] hover:scale-110 hover:bg-red-700 transition-all z-50 group border border-white/20 overflow-hidden"
        aria-label="Open AI Assistant"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        <span className="absolute -top-1 -right-1 bg-morocco-gold text-[8px] font-black w-5 h-5 flex items-center justify-center rounded-lg shadow-xl animate-bounce">1</span>
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>
    );
  }

  return (
    <div className="chat-panel fixed bottom-0 right-0 w-full h-[100dvh] sm:bottom-8 sm:right-8 sm:w-[420px] sm:h-[650px] bg-white dark:bg-gray-950 sm:rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] flex flex-col z-50 overflow-hidden animate-in slide-in-from-bottom-10 border-t sm:border border-white/20 dark:border-white/5">
      <div className="chat-panel-header bg-gray-950 p-6 pt-10 sm:pt-6 text-white flex justify-between items-center relative overflow-hidden shrink-0">
        <div className="absolute top-0 right-0 w-32 h-32 bg-morocco-red/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 bg-gradient-to-br from-morocco-red to-red-800 rounded-2xl flex items-center justify-center text-white shadow-lg animate-pulse-slow">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-black text-xl leading-none tracking-tighter uppercase">AI <span className="text-morocco-red">Assistant</span></h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-morocco-green animate-pulse"></span>
              {backendLive ? 'LLM • Live' : 'Smart Guide • Offline'}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          className="w-10 h-10 bg-white/5 hover:bg-white/10 flex items-center justify-center rounded-xl transition-colors relative z-10"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex gap-3 overflow-x-auto no-scrollbar shrink-0">
        {quickActions.map((action, i) => (
          <Link 
            key={i} 
            to={action.link}
            className="flex items-center gap-2 whitespace-nowrap bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-morocco-red hover:border-morocco-red/30 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm"
          >
            {action.icon}
            {action.label}
          </Link>
        ))}
      </div>

      <div className="flex-1 p-6 overflow-y-auto bg-gray-50 dark:bg-gray-950/20 flex flex-col gap-6 no-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-4 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-1 shadow-lg ${msg.sender === 'user' ? 'bg-gray-900 text-white' : 'bg-morocco-gold text-white'}`}>
              {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={`p-5 rounded-3xl text-sm leading-relaxed font-medium shadow-xl whitespace-pre-line ${
              msg.sender === 'user' 
                ? 'bg-gray-900 text-white rounded-tr-sm' 
                : 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-4 max-w-[85%] self-start animate-fade-in">
            <div className="w-10 h-10 rounded-2xl bg-morocco-gold text-white flex items-center justify-center shrink-0 shadow-lg mt-1">
              <Bot className="w-5 h-5" />
            </div>
            <div className="p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-tl-sm flex gap-2 shadow-xl items-center">
              <span className="w-1.5 h-1.5 bg-morocco-red rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-morocco-red rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-morocco-red rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shrink-0">
        <form 
          className="flex gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search matches, city guides..."
            className="flex-1 bg-gray-50 dark:bg-gray-950 border-2 border-transparent focus:border-morocco-red/30 text-gray-900 dark:text-white px-6 py-4 rounded-2xl outline-none transition-all text-sm font-bold shadow-inner"
          />
          <button 
            type="submit"
            disabled={!input.trim()}
            className="w-14 h-14 bg-morocco-red text-white flex items-center justify-center rounded-2xl hover:bg-red-700 disabled:opacity-50 disabled:hover:bg-morocco-red transition-all shadow-xl shadow-morocco-red/20 active:scale-90"
          >
            <Send className="w-6 h-6 ml-1" />
          </button>
        </form>
        <p className="text-[9px] text-center text-gray-400 font-black uppercase tracking-[0.2em] mt-5">
        </p>
      </div>
    </div>
  );
}
