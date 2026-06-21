import React, { useState, useEffect } from 'react';
import { X, Mail, User, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const LeadPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Check if user has already submitted the lead form or dismissed it this session
    const hasSeenLeadPopup = localStorage.getItem('cnc_lead_popup_seen');
    if (!hasSeenLeadPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500); // 1.5 seconds delay

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    // Mark as seen for this session so we don't annoy the user on every page load
    localStorage.setItem('cnc_lead_popup_seen', 'true');
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validations
    if (!formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!formData.email.trim() || !validateEmail(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      setError('Please enter a valid mobile number.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE}/api/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          courseInterest: 'Auto-Popup Lead Capture',
          message: 'Lead registration from homepage auto-popup modal.'
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        localStorage.setItem('cnc_lead_popup_seen', 'true');
        setTimeout(() => {
          setIsOpen(false);
        }, 2500); // Auto close after 2.5 seconds
      } else {
        setError(data.message || 'Failed to submit details. Please try again.');
      }
    } catch (err) {
      setError('Server connection failed. Please check your network.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="lead-modal-overlay animate-fade-in">
      <div className="lead-modal-content glass-panel" style={{ border: '1px solid var(--border-active)' }}>
        <button className="lead-modal-close" onClick={handleClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {success ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ color: 'var(--success)', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
              <CheckCircle size={64} style={{ animation: 'scaleUp 0.4s ease-out' }} />
            </div>
            <h3 style={{ fontSize: '22px', fontWeight: '700', color: 'white', marginBottom: '10px' }}>Thank You!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5' }}>
              Your counselor request has been registered. Our career experts will get in touch with you shortly.
            </p>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: '25px', textAlign: 'center' }}>
              <span className="section-tag" style={{ fontSize: '10px' }}>Limited Slots Available</span>
              <h3 style={{ fontSize: '22px', fontWeight: '800', color: 'white', marginTop: '5px' }}>Start Your Network Career</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '6px' }}>
                Fill in your details below to lock in a free 1-on-1 counseling session with our CCIE experts.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: '500' }}>Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 15px 12px 38px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-light)',
                      color: 'white',
                      outline: 'none',
                      fontSize: '13px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: '500' }}>Email Address *</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 15px 12px 38px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-light)',
                      color: 'white',
                      outline: 'none',
                      fontSize: '13px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px', fontWeight: '500' }}>Mobile Number *</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="tel"
                    required
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 15px 12px 38px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-light)',
                      color: 'white',
                      outline: 'none',
                      fontSize: '13px',
                      transition: 'border-color 0.2s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
                  />
                </div>
              </div>

              {error && (
                <div style={{ display: 'flex', gap: '8px', color: '#ef4444', fontSize: '12px', alignItems: 'center', marginTop: '5px' }}>
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="hero-btn"
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  marginTop: '10px',
                  fontWeight: '600',
                  fontSize: '14px'
                }}
              >
                {submitting ? 'Submitting...' : 'Register For Counseling'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadPopup;
