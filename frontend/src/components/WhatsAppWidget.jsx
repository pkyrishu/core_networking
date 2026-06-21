import React, { useState } from 'react';
import { Send, MessageCircle, X } from 'lucide-react';

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const phoneNumber = '919625343392';
      const encodedText = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
      window.open(whatsappUrl, '_blank');
      setMessage('');
      setIsOpen(false);
    }
  };

  return (
    <div className="whatsapp-widget-container">
      {/* Floating Button */}
      <button className="whatsapp-trigger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={26} /> : <MessageCircle size={28} />}
      </button>

      {/* Chat Popover */}
      {isOpen && (
        <div className="whatsapp-chat-box glass-panel">
          <div className="whatsapp-header">
            <div className="agent-avatar">
              <span style={{ fontSize: '20px', fontWeight: 'bold' }}>CN</span>
              <div className="agent-status-dot"></div>
            </div>
            <div className="agent-info">
              <h4>CNC Support Desk</h4>
              <p>Typically replies in minutes</p>
            </div>
          </div>
          
          <div className="whatsapp-body">
            <div className="chat-bubble">
              <p>Hi there! 👋 How can we help you with your Networking training or Rack Rental queries today?</p>
              <span className="chat-time">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>

          <form onSubmit={handleSend} className="whatsapp-footer">
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button type="submit" className="whatsapp-send-btn">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default WhatsAppWidget;
