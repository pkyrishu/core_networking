import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, MapPin, Phone, Facebook, Youtube, Linkedin, ShieldAlert } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-brand-col">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="logo-icon-wrapper" style={{ background: 'transparent', padding: 0 }}>
              <svg width="28" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                <rect width="36" height="36" rx="8" fill="url(#logoGradFooter)" />
                <circle cx="18" cy="18" r="9" stroke="var(--primary)" strokeWidth="2" strokeOpacity="0.85" />
                <line x1="18" y1="9" x2="18" y2="27" stroke="var(--primary)" strokeWidth="1.5" />
                <line x1="9" y1="18" x2="27" y2="18" stroke="var(--primary)" strokeWidth="1.5" />
                <circle cx="18" cy="18" r="4.5" fill="var(--accent)" />
                <circle cx="18" cy="9" r="2.5" fill="var(--primary)" />
                <circle cx="18" cy="27" r="2.5" fill="var(--primary)" />
                <circle cx="9" cy="18" r="2.5" fill="var(--primary)" />
                <circle cx="27" cy="18" r="2.5" fill="var(--primary)" />
                <defs>
                  <linearGradient id="logoGradFooter" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f1f5f9" />
                    <stop offset="1" stopColor="#cbd5e1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="logo-text">
              <span style={{ color: 'var(--text-primary)', fontSize: '18px', fontWeight: '800', letterSpacing: '1px', lineHeight: 1 }}>CNC</span>
              <span className="logo-subtext" style={{ color: 'var(--primary)', fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '2px' }}>Academy</span>
            </div>
          </div>
          <p>
            CNC Networking Academy is an industry-leading training facility specializing in real-world networking devices, firewalls, and server load balancing.
          </p>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook size={16} /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer"><Youtube size={16} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={16} /></a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="footer-col-title">Quick Links</h4>
          <ul className="footer-links">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/courses">Courses</NavLink></li>
            <li><NavLink to="/rack-rental">Rack Rental</NavLink></li>
            <li><NavLink to="/blog">Blog</NavLink></li>
            <li><NavLink to="/victory">Our Victory</NavLink></li>
          </ul>
        </div>

        {/* Resources Column */}
        <div>
          <h4 className="footer-col-title">Resources</h4>
          <ul className="footer-links">
            <li><NavLink to="/certificate">Verify E-Certificate</NavLink></li>
            <li><NavLink to="/contact">Contact Support</NavLink></li>
            <li><NavLink to="/login">Student Login Portal</NavLink></li>
            <li><NavLink to="/courses?category=MultiVendor">F5 Balancers</NavLink></li>
            <li><NavLink to="/courses?category=Security">Firewall Labs</NavLink></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="footer-col-title">Get In Touch</h4>
          <div className="footer-contact-item">
            <MapPin size={24} />
            <span>128, Main Tech Corridor, Sector 62, Noida, UP, India</span>
          </div>
          <div className="footer-contact-item">
            <Phone size={18} />
            <span>+91 962 534 3392<br />+91 931 534 4729</span>
          </div>
          <div className="footer-contact-item">
            <Mail size={18} />
            <span>info@cncacademy.com<br />support@cncacademy.com</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} CNC Academy. All Rights Reserved. Designed for premium networking careers.</p>
        <div style={{ display: 'flex', gap: '15px' }}>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
