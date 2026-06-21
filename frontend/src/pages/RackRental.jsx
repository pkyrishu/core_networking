import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, API_BASE } from '../context/AuthContext';
import { Server, Calendar, Clock, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';

const RackRental = () => {
  const [selectedRack, setSelectedRack] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(null);
  const [bookingError, setBookingError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { user, token } = useAuth();
  const navigate = useNavigate();

  const rackOptions = [
    {
      id: 'rack_f5',
      name: 'BIG-IP F5 Balancer Rack',
      devices: '4x F5 BIG-IP LTM/GTM Virtual Appliances, 2x Catalyst 3750 Switches',
      price: 40,
      icon: <Cpu size={24} />
    },
    {
      id: 'rack_paloalto',
      name: 'PaloAlto Enterprise Security Rack',
      devices: '2x Palo Alto PA-220 Firewalls, 1x Cisco ISR Router, 2x Linux Hosts',
      price: 35,
      icon: <Server size={24} />
    },
    {
      id: 'rack_ccie_sec',
      name: 'Cisco CCIE Security Lab Rack',
      devices: 'Cisco ASA 5515-X, Firepower Threat Defense (FTD), ISE Node, Catalyst 3850',
      price: 45,
      icon: <Server size={24} />
    },
    {
      id: 'rack_rs',
      name: 'Cisco Enterprise Routing & Switching Rack',
      devices: '4x Cisco ISR 4331 Routers, 4x Catalyst 3650 Multilayer Switches',
      price: 25,
      icon: <Server size={24} />
    }
  ];

  const timeSlots = [
    { id: 'morning', label: 'Morning Slot', time: '10:00 AM - 02:00 PM' },
    { id: 'afternoon', label: 'Afternoon Slot', time: '02:00 PM - 06:00 PM' },
    { id: 'night', label: 'Night Slot', time: '06:00 PM - 10:00 PM' }
  ];

  const handleBookRack = async () => {
    if (!user) {
      navigate('/login?redirect=rack-rental');
      return;
    }

    if (!selectedRack || !bookingDate || !selectedSlot) {
      setBookingError('Please complete all booking selections.');
      return;
    }

    setBookingError('');
    setSubmitting(true);

    try {
      const slotLabel = timeSlots.find(s => s.id === selectedSlot).time;
      const res = await fetch(`${API_BASE}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          rackType: selectedRack.name,
          date: bookingDate,
          slot: slotLabel,
          cost: selectedRack.price
        })
      });

      const data = await res.json();
      if (data.success) {
        setBookingSuccess(data.booking);
      } else {
        setBookingError(data.message || 'Booking request failed.');
      }
    } catch (err) {
      setBookingError('Server connection failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ left: '5%', bottom: '10%' }}></div>

      <div className="section-header">
        <span className="section-tag">24/7 Lab Access Scheduler</span>
        <h2 className="section-title">Physical Network Racks</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Book a dedicated, isolated physical topology to test and configurations on live devices.</p>
      </div>

      {bookingSuccess ? (
        <div className="glass-panel" style={{ maxWidth: '600px', margin: '40px auto 0', padding: '40px', textAlign: 'center', borderColor: 'var(--success)' }}>
          <div style={{ color: 'var(--success)', marginBottom: '20px' }}>
            <CheckCircle size={64} style={{ margin: '0 auto' }} />
          </div>
          <h2 style={{ marginBottom: '15px' }}>Booking Confirmed!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '25px', fontSize: '15px' }}>
            Your rental slot for <strong>{bookingSuccess.rackType}</strong> has been secured for <strong>{bookingSuccess.date}</strong> ({bookingSuccess.slot}).
          </p>

          <div className="glass-panel" style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.15)', textAlign: 'left', marginBottom: '25px', fontSize: '13px' }}>
            <h4 style={{ marginBottom: '10px', color: 'white' }}>VPN Connection Details</h4>
            <p style={{ marginBottom: '8px' }}><strong>IP Address:</strong> 203.115.80.12</p>
            <p style={{ marginBottom: '8px' }}><strong>Group Name:</strong> CNC_LABS</p>
            <p style={{ marginBottom: '8px' }}><strong>Protocol:</strong> Cisco AnyConnect SSL VPN</p>
            <p style={{ color: 'var(--accent)', marginTop: '10px' }}>* Credentials have been sent to your student portal dashboard.</p>
          </div>

          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button className="hero-btn" onClick={() => navigate('/login')}>Go to Dashboard</button>
            <button className="hero-btn" style={{ backgroundColor: 'transparent', border: '1px solid var(--border-light)', boxShadow: 'none' }} onClick={() => setBookingSuccess(null)}>Book Another Rack</button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', marginTop: '40px', alignItems: 'flex-start' }}>
          
          {/* Rack selection grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <h3 style={{ fontSize: '20px', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>Step 1: Choose Your Lab Topology</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
              {rackOptions.map((rack) => (
                <div 
                  key={rack.id}
                  onClick={() => setSelectedRack(rack)}
                  className="glass-panel"
                  style={{
                    padding: '20px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    borderWidth: '1px',
                    borderColor: selectedRack?.id === rack.id ? 'var(--border-active)' : 'var(--border-light)',
                    backgroundColor: selectedRack?.id === rack.id ? 'var(--bg-tertiary)' : ''
                  }}
                >
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: selectedRack?.id === rack.id ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: selectedRack?.id === rack.id ? 'white' : 'var(--text-secondary)'
                  }}>
                    {rack.icon}
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <h4 style={{ fontSize: '16px' }}>{rack.name}</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{rack.devices}</p>
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--accent)' }}>
                    ${rack.price}<span style={{ fontSize: '12px', fontWeight: '400', color: 'var(--text-muted)' }}>/slot</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Date, slot and confirmation panel */}
          <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '18px', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px', marginBottom: '20px' }}>Step 2 & 3: Date & Time</h3>
            
            {/* Calendar picker */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                <Calendar size={16} />
                <span>Select Booking Date</span>
              </label>
              <input 
                type="date" 
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-light)',
                  color: 'white',
                  outline: 'none',
                  fontSize: '14px'
                }}
              />
            </div>

            {/* Time Slot boxes */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                <Clock size={16} />
                <span>Select Four-Hour Session Slot</span>
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {timeSlots.map((slot) => (
                  <div 
                    key={slot.id}
                    onClick={() => setSelectedSlot(slot.id)}
                    style={{
                      padding: '12px 15px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid',
                      borderColor: selectedSlot === slot.id ? 'var(--border-active)' : 'var(--border-light)',
                      backgroundColor: selectedSlot === slot.id ? 'var(--bg-tertiary)' : 'rgba(0,0,0,0.15)',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '13px'
                    }}
                  >
                    <span><strong>{slot.label}:</strong> {slot.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculation review */}
            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px', marginBottom: '25px' }}>
              <h4 style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px' }}>Booking Summary</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                <span>Selected Rack:</span>
                <span>{selectedRack ? selectedRack.name : 'None'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                <span>Selected Date:</span>
                <span>{bookingDate || 'None'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px' }}>
                <span>Session Slot:</span>
                <span>{selectedSlot ? timeSlots.find(s => s.id === selectedSlot).label : 'None'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-light)', paddingTop: '15px', fontSize: '20px', fontWeight: '800' }}>
                <span>Total Amount:</span>
                <span style={{ color: 'var(--accent)' }}>${selectedRack ? selectedRack.price : 0}</span>
              </div>
            </div>

            {bookingError && <p style={{ fontSize: '13px', color: '#ef4444', marginBottom: '15px' }}>{bookingError}</p>}
            
            {!user && (
              <div style={{ display: 'flex', gap: '8px', fontSize: '12px', color: 'var(--text-muted)', backgroundColor: 'var(--accent-glow)', padding: '12px', borderRadius: '4px', border: '1px solid rgba(255, 143, 0, 0.2)', marginBottom: '15px' }}>
                <ShieldAlert size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <span>You must be logged in as a student to book physical racks. Clicking 'Book session' will guide you to our portal.</span>
              </div>
            )}

            <button 
              onClick={handleBookRack}
              disabled={submitting}
              className="hero-btn"
              style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '14px', borderRadius: 'var(--radius-sm)' }}
            >
              {submitting ? 'Processing Book...' : user ? 'Book Session' : 'Login & Book Session'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RackRental;
