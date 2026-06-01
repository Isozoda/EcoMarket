'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  MessageSquare, 
  Clock, 
  Trash2, 
  Paperclip, 
  Send, 
  User, 
  ChevronRight,
  Phone,
  Mail,
  Send as TeleIcon,
  MapPin,
  HelpCircle,
  Headphones
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export default function SupportPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: '🌿 Салом! Ман AI ассистенти Эко Маркет ҳастам. Чӣ тавр ба шумо кӯмак расонида метавонам?',
      time: '10:30',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const currentTime = new Date().toLocaleTimeString('tg-TJ', { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: textToSend,
      time: currentTime,
    };
    
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      setIsTyping(false);
      let replyText = '';
      const query = textToSend.toLowerCase();

      if (query.includes('таҳвил') || query.includes('вақт')) {
        replyText = '🌿 Одатан, вақти таҳвил дар Душанбе 60 дақиқа мебошад, агар фармоиш то соати 22:00 дода шавад. Барои заказҳои аз 300 сомонӣ зиёд, таҳвил ройгон аст.';
      } else if (query.includes('пардохт') || query.includes('роҳ')) {
        replyText = '🌿 Шумо метавонед бо кортҳои бонкӣ (Visa, Mastercard, Корти Миллӣ), нақдӣ ҳангоми гирифтани заказ, ё тавассути онлайн-банкингҳо (Click, Сомбонк) пардохт кунед.';
      } else if (query.includes('бозгашт') || query.includes('мол')) {
        replyText = '🌿 Агар сифати маҳсулоти гирифташуда ба шумо маъқул нагардад, дар давоми 24 соат метавонед онро баргардонед ё иваз кунед.';
      } else if (query.includes('сифат') || query.includes('табиӣ')) {
        replyText = '🌿 Ҳама маҳсулоти Эко Маркет 100% табиӣ ва бе консервантҳо мебошанд. Мо бевосита бо боғдорон ва деҳқонони ватанӣ кор мекунем.';
      } else if (query.includes('бонус') || query.includes('купон')) {
        replyText = '🌿 Шумо барои ҳар як харид холҳои бонусӣ мегиред (250 хол дар ҳисоби шумост!). Шумо инчунин метавонед купони ECOM10-ро барои гирифтани 10% тахфиф истифода баред.';
      } else {
        replyText = '🌿 Ташаккур барои саволатон! Паёми шумо қабул шуд. Барои маълумоти бештар шумо метавонед бо оператори мо дар тамос шавед: +992 20 568 68 84.';
      }

      const aiMsg: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString('tg-TJ', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  const handleClearChat = () => {
    if (confirm('Оё мехоҳед таърихи чатро тоза кунед?')) {
      setMessages([
        {
          id: 'msg-1',
          sender: 'ai',
          text: '🌿 Салом! Ман AI ассистенти Эко Маркет ҳастам. Чӣ тавр ба шумо кӯмак расонида метавонам?',
          time: '10:30',
        },
      ]);
      toast.success('Таърихи чат тоза карда шуд.');
    }
  };

  const handleCallOperator = () => {
    toast.success('Пайвастшавӣ бо оператор... Мунтазир бошед.', { icon: '💬' });
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Title */}
      <div className="flex flex-col gap-1 select-none">
        <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-2">
          <span>Асосӣ</span>
          <span>/</span>
          <span className="text-primary font-bold">Дастгирӣ</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mt-1">
          Маркази дастгирӣ
        </h1>
      </div>

      {/* Support Layout */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        
        {/* Left Side: Support Sidebar Menu */}
        <aside className="w-full lg:w-[260px] bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex flex-col justify-between select-none">
          <div className="flex flex-col gap-5">
            <h3 className="font-extrabold text-slate-800 text-sm pl-1 border-b pb-2">Дастгирии муштариён</h3>
            
            <nav className="flex flex-col gap-0.5">
              <button className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold bg-primary text-white shadow-xs text-left w-full cursor-pointer">
                <div className="flex items-center gap-3">
                  <Bot size={16} />
                  <span>Чати зинда бо AI</span>
                </div>
                <span className="bg-white/20 text-white font-extrabold text-[8px] px-2 py-0.5 rounded-md">24/7</span>
              </button>
              
              <button onClick={handleCallOperator} className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-600 hover:bg-slate-50 text-left w-full mt-1 cursor-pointer">
                <div className="flex items-center gap-3">
                  <MessageSquare size={16} />
                  <span>Бо оператор сӯҳбат</span>
                </div>
                <span className="bg-primary text-white font-extrabold text-[8px] px-2 py-0.5 rounded-md animate-pulse">Online</span>
              </button>
            </nav>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-50 pt-5 text-xs text-slate-500 font-semibold leading-relaxed">
            <div className="flex items-start gap-2">
              <Phone size={14} className="text-primary mt-0.5 flex-shrink-0" />
              <a href="tel:+992205686884" className="hover:text-primary transition-colors text-slate-700 font-extrabold">+992 20 568 68 84</a>
            </div>
            <div className="flex items-start gap-2">
              <Mail size={14} className="text-primary mt-0.5 flex-shrink-0" />
              <span>info@ecomarket.tj</span>
            </div>
            <div className="flex items-start gap-2">
              <TeleIcon size={14} className="text-primary mt-0.5 flex-shrink-0" />
              <span>@iso_dev_09</span>
            </div>
          </div>
        </aside>

        {/* Central Panel: Chat Window */}
        <div className="flex-1 w-full bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col overflow-hidden min-h-[500px]">
          
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-100 select-none">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <Bot size={22} className="stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-extrabold text-slate-800 leading-none">Чати зинда бо AI</span>
                <span className="text-[10px] text-slate-400 font-semibold mt-1">Ассистенти Эко Маркет ҳамеша фаъол аст</span>
              </div>
            </div>
            <button
              onClick={handleClearChat}
              className="p-2 text-slate-400 hover:text-red-500 rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 select-none bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[80%] ${
                  msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                }`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 select-none border border-slate-100 shadow-sm ${
                  msg.sender === 'user' ? 'bg-primary text-white' : 'bg-white text-primary'
                }`}>
                  {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>

                {/* Message balloon */}
                <div className={`flex flex-col gap-1 rounded-2xl p-3.5 shadow-sm text-xs md:text-sm font-semibold leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-primary text-white rounded-tr-none'
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  <p>{msg.text}</p>
                  <span className={`text-[9px] font-bold self-end mt-1 ${
                    msg.sender === 'user' ? 'text-primary-100' : 'text-slate-400'
                  }`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Loader Indicator */}
            {isTyping && (
              <div className="flex gap-3 self-start max-w-[80%] items-center animate-pulse">
                <div className="w-8 h-8 rounded-full bg-white text-primary flex items-center justify-center border border-slate-100">
                  <Bot size={14} />
                </div>
                <div className="bg-white text-slate-400 border border-slate-100 rounded-2xl rounded-tl-none p-3.5 text-xs font-semibold">
                  AI чоп карда истодааст...
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Quick options buttons tag list */}
          <div className="px-5 py-3 border-t border-slate-50 bg-white flex flex-wrap gap-2 select-none">
            {[
              'Вақти таҳвил',
              'Роҳҳои пардохт',
              'Бозгардонии мол',
              'Сифати маҳсулот',
              'Бонус ва тахфифҳо'
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleQuickQuestion(q)}
                className="px-3.5 py-1.5 bg-slate-50 border border-slate-150 hover:border-primary-200 text-slate-600 hover:text-primary text-[11px] font-bold rounded-full transition-all cursor-pointer select-none"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Typing inputs box bar */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center gap-3">
            <button
              onClick={() => toast('Боркунии ҳуҷҷатҳо ба наздикӣ фаъол мешавад!')}
              className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer hover:bg-slate-100 transition-colors shadow-sm"
            >
              <Paperclip size={18} />
            </button>
            
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage(inputText);
              }}
              placeholder="Саволи худро нависед..."
              className="flex-1 px-4 py-3 bg-white border border-slate-200 text-slate-800 text-xs md:text-sm font-semibold rounded-2xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary-50 transition-all shadow-sm"
            />

            <button
              onClick={() => handleSendMessage(inputText)}
              className="p-3 bg-primary hover:bg-primary-700 text-white rounded-2xl shadow-md shadow-primary-100 transition-all hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
            >
              <Send size={16} className="fill-current text-white" />
            </button>
          </div>

        </div>

        {/* Right Side: AI Info Card */}
        <aside className="hidden xl:flex w-[260px] flex-col gap-6 select-none bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
          
          {/* Bot info */}
          <div className="bg-linear-to-br from-primary-500 to-primary-700 text-white p-5 rounded-2xl shadow-md shadow-primary-50">
            <h3 className="font-extrabold text-sm flex items-center gap-2">
              <Bot size={18} className="stroke-[2.5]" />
              <span>AI Ассистент</span>
            </h3>
            <p className="text-[10px] text-primary-100 font-semibold leading-relaxed mt-2.5">
              Ман метавонам ба шумо дар бораи вақти таҳвил, тарзи пардохт ва бозгардонии мол кӯмак расонам.
            </p>
          </div>

          {/* Quick FAQ links list */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider pl-1">Саволҳои маъмул:</h4>
            <div className="flex flex-col gap-1.5 text-xs text-slate-600 font-semibold leading-snug">
              {[
                'Вақти таҳвил чанд вақт аст?',
                'Чӣ гуна фармоишро бекор кунам?',
                'Ба дигар минтақаҳо мефиристед?',
                'Чӣ гуна пардохт кунам?',
                'Бонусҳоро чӣ гуна истифода барам?'
              ].map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(q)}
                  className="text-left py-1 hover:text-primary transition-colors cursor-pointer flex items-start gap-1"
                >
                  <span className="text-primary mt-0.5">•</span>
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-slate-100" />

          {/* Call operator backup block */}
          <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-col gap-3">
            <h4 className="font-bold text-xs text-slate-700 flex items-center gap-1.5">
              <Headphones size={16} className="text-primary" />
              <span>Ба кӯмаки бештар ниёз доред?</span>
            </h4>
            <p className="text-[10px] text-slate-400 leading-normal font-semibold">
              Агар саволи шумо махсус бошад, оператори моро даъват кунед.
            </p>
            <button
              onClick={handleCallOperator}
              className="w-full py-2 bg-primary hover:bg-primary-700 text-white rounded-xl text-[10px] font-extrabold shadow-sm transition-all cursor-pointer uppercase tracking-wider"
            >
              Операторро даъват кунед
            </button>
          </div>

        </aside>

      </div>

    </div>
  );
}
