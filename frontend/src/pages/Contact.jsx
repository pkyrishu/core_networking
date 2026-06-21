import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, AlertTriangle } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', courseInterest: 'General Inquiry', message: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const courseList = [
    'General Inquiry',
    'BIG-IP F5 LTM/GTM',
    'PaloAlto Firewall',
    'FortiGate Security',
    'Cisco CCIE Labs',
    'Web-Development',
    'Automation - Devnet',
    'Rack Rental Booking'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/api/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (data.success) {
        setSuccess(data.message);
        setFormData({ name: '', email: '', phone: '', courseInterest: 'General Inquiry', message: '' });
      } else {
        setError(data.message || 'Failed to submit contact request.');
      }
    } catch (err) {
      setError('Connection to server failed. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ right: '10%', top: '15%' }}></div>

      <div className="section-header">
        <span className="section-tag">24/7 Counselor Desk</span>
        <h2 className="section-title">Get In Touch</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Have questions about our syllabus, hostel facilities, or rack rentals? Reach out to us directly.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '40px', marginTop: '40px', alignItems: 'flex-start' }}>
        
        {/* Contact Info Details Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <div className="glass-panel" style={{ padding: '25px', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(224, 122, 43, 0.1)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
              <Phone size={24} style={{ margin: '0 auto' }} />
            </div>
            <div>
              <h4 style={{ fontSize: '16px', color: 'white' }}>Hotline Numbers</h4>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>+91 962 534 3392 | +91 931 534 4729</p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '25px', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(59, 82, 226, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
              <Mail size={24} style={{ margin: '0 auto' }} />
            </div>
            <div>
              <h4 style={{ fontSize: '16px', color: 'white' }}>Email Support</h4>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>info@cncacademy.com | support@cncacademy.com</p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '25px', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
              <MapPin size={24} style={{ margin: '0 auto' }} />
            </div>
            <div>
              <h4 style={{ fontSize: '16px', color: 'white' }}>Academy Address</h4>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>128, Main Tech Corridor, Sector 62, Noida, UP, India</p>
            </div>
          </div>

          {/* Custom Styled Map Panel */}
          <div className="glass-panel" style={{ padding: '20px', height: '230px', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-light)' }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: 'radial-gradient(var(--bg-tertiary) 1px, transparent 1px)',
              backgroundSize: '15px 15px',
              opacity: 0.3
            }}></div>
            
            {/* Draw custom road networks */}
            <div style={{ position: 'absolute', top: '40%', left: 0, width: '100%', height: '15px', backgroundColor: 'var(--bg-secondary)', borderY: '1px solid var(--border-light)' }}></div>
            <div style={{ position: 'absolute', top: 0, left: '60%', width: '15px', height: '100%', backgroundColor: 'var(--bg-secondary)', borderX: '1px solid var(--border-light)' }}></div>
            
            {/* Location marker pin */}
            <div style={{ position: 'absolute', top: '35%', left: '58%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3 }}>
              <MapPin size={32} fill="var(--accent)" stroke="white" style={{ animation: 'bounce 2s infinite' }} />
              <div style={{ fontSize: '9px', fontWeight: 'bold', padding: '2px 6px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--accent)', borderRadius: '2px', marginTop: '4px', whiteSpace: 'nowrap' }}>CNC ACADEMY</div>
            </div>
            <style>{`
              @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-8px); }
              }
            `}</style>
            
            <span style={{ position: 'absolute', bottom: '15px', left: '20px', fontSize: '11px', color: 'var(--text-muted)' }}>* Academy Location Simulator</span>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="glass-panel" style={{ padding: '35px', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '25px', color: 'white' }}>Send Counselor Request</h3>

          {success ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ color: 'var(--success)', marginBottom: '15px' }}>
                <CheckCircle size={54} style={{ margin: '0 auto' }} />
              </div>
              <h4 style={{ fontSize: '18px', color: 'white', marginBottom: '10px' }}>Message Sent!</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{success}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Your Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Your Email *</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', flexWrap: 'wrap' }}>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Course of Interest</label>
                  <select 
                    value={formData.courseInterest}
                    onChange={(e) => setFormData({ ...formData, courseInterest: e.target.value })}
                    style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px', cursor: 'pointer' }}
                  >
                    {courseList.map((c, idx) => (
                      <option key={idx} value={c} style={{ backgroundColor: 'var(--bg-secondary)' }}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Your Message *</label>
                <textarea 
                  rows="5"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px', resize: 'vertical' }}
                ></textarea>
              </div>

              {error && (
                <div style={{ display: 'flex', gap: '8px', color: '#ef4444', fontSize: '12px', alignItems: 'center' }}>
                  <AlertTriangle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <button 
                type="submit" 
                disabled={submitting}
                className="hero-btn"
                style={{ width: 'fit-content', display: 'flex', gap: '8px', alignItems: 'center', padding: '12px 30px', borderRadius: 'var(--radius-sm)' }}
              >
                {submitting ? 'Sending...' : <><Send size={16} /> Send Message</>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
