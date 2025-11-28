import { useState, useRef, useEffect } from 'react';
import { Modal } from '../Modal';
import { Send } from 'lucide-react';

interface ColbotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'bot';
  text: string;
}

export function ColbotModal({ isOpen, onClose }: ColbotModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: 'Merhaba! Renk seçimi, palet tasarımı ve trendler hakkında soru sorabilirsiniz. Size nasıl yardımcı olabilirim?',
    },
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const responses = [
    'Harika bir soru! Renk teorisinde, tamamlayıcı renkler (complementary colors) renk çarkında birbirinin tam karşısında bulunan renklerdir.',
    'Modern web tasarımında, 60-30-10 kuralı çok popülerdir: %60 ana renk, %30 ikincil renk, %10 vurgu rengi.',
    '2025\'in trend renkleri arasında Viva Magenta, Sky Blue ve Sage Green öne çıkıyor.',
    'Mavi tonlar güven ve profesyonellik hissi verirken, turuncu enerjik ve dostça bir atmosfer yaratır.',
    'WCAG standartlarına göre, normal metin için minimum 4.5:1 kontrast oranı önerilir.',
    'Renk paleti oluştururken, hedef kitlenizi ve markanızın duygusal mesajını düşünün.',
    'Pastel renkler sakin ve zarif bir his verirken, canlı renkler dinamik ve enerjik bir etki yaratır.',
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botResponse: Message = {
        role: 'bot',
        text: responses[Math.floor(Math.random() * responses.length)],
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🤖 COLBOT Renk Asistanı" maxWidth="xl">
      <div className="space-y-4">
        {/* Chat Area */}
        <div className="h-96 overflow-y-auto space-y-3 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-xl ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-purple-500/20 border border-purple-500/30 text-slate-200'
                }`}
              >
                {message.role === 'bot' && (
                  <p className="text-xs text-pink-400 mb-1">🤖 COLBOT</p>
                )}
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Soru yazın..."
            className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-pink-400 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Questions */}
        <div className="pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-400 mb-3">Örnek sorular:</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Mavi ve turuncu uyumlu mu?',
              'Web sitesi için renk paleti öner',
              'WCAG kontrast nedir?',
              '2025 trend renkleri neler?',
            ].map((question, i) => (
              <button
                key={i}
                onClick={() => setInput(question)}
                className="px-3 py-1.5 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-300 hover:border-pink-400 hover:text-pink-400 transition-all"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
