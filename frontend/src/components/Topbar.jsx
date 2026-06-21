import React from 'react';
import { Clock, Phone, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Topbar = () => {
  const navigate = useNavigate();

  return (
    <div className="header-topbar">
      <div className="container topbar-content">
        <div className="topbar-info">
          <div className="info-item">
            <Clock size={16} className="info-icon" />
            <span><strong>Business Hours:</strong> Mon to Sat: 10 Am - 10 Pm</span>
          </div>
          <div className="info-item">
            <Phone size={16} className="info-icon" />
            <span>+91 962 534 3392 | +91 931 534 4729</span>
          </div>
        </div>
        <div className="topbar-cta">
          <button className="btn-touch" onClick={() => navigate('/contact')}>
            Get in Touch <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
