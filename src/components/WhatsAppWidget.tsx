
import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const phoneNumber = "254117333818";
  
  const predefinedMessages = [
    "Hi, I need help with tax compliance",
    "I'd like to book a consultation",
    "I need assistance with VAT filing", 
    "Can you help with financial reporting?"
  ];

  const sendWhatsAppMessage = (msg: string) => {
    const encodedMessage = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setIsOpen(false);
    setMessage('');
  };

  const handleSendCustomMessage = () => {
    if (message.trim()) {
      sendWhatsAppMessage(message);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chat Widget */}
      {isOpen && (
        <div className="mb-4 bg-white rounded-lg shadow-2xl border w-80 sm:w-96 animate-fade-in">
          <div className="bg-green-500 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                <MessageCircle size={16} />
              </div>
              <div>
                <h3 className="font-semibold">Fiona Witaba</h3>
                <p className="text-xs opacity-90">CPA & Tax Consultant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="p-4">
            <p className="text-gray-600 text-sm mb-4">
              Hi! How can I help you with your tax and financial needs today?
            </p>
            
            <div className="space-y-2 mb-4">
              {predefinedMessages.map((msg, index) => (
                <button
                  key={index}
                  onClick={() => sendWhatsAppMessage(msg)}
                  className="w-full text-left p-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-md transition-colors"
                >
                  {msg}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendCustomMessage()}
                className="flex-1 text-sm"
              />
              <Button
                onClick={handleSendCustomMessage}
                size="sm"
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <Send size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Open WhatsApp chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default WhatsAppWidget;
