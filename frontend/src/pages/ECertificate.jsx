import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Search, ShieldCheck, FileText, Calendar, Award, XCircle } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const ECertificate = () => {
  const [certNumber, setCertNumber] = useState('');
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!certNumber.trim()) return;

    setLoading(true);
    setError('');
    setCertificate(null);

    try {
      const res = await fetch(`${API_BASE}/api/certificates/verify/${encodeURIComponent(certNumber.trim())}`);
      const data = await res.json();

      if (data.success) {
        setCertificate(data.certificate);
        // Trigger celebratory confetti explosion!
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else {
        setError(data.message || 'Certificate number not found.');
      }
    } catch (err) {
      setError('Connection to verification server failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ left: '5%', top: '15%' }}></div>
      <div className="glow-spot" style={{ right: '5%', bottom: '15%' }}></div>

      <div className="section-header">
        <span className="section-tag">Credential Verification Hub</span>
        <h2 className="section-title">E-Certificate Verification</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Instantly verify the credentials and CCIE training diplomas issued by CNC Networking Academy.</p>
      </div>

      {/* Verification search panel */}
      <div className="glass-panel" style={{ maxWidth: '600px', margin: '40px auto 0', padding: '35px', border: '1px solid var(--border-light)' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={22} style={{ color: 'var(--accent)' }} />
          Enter Certificate Code
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Please input the verification code listed on the bottom corner of the candidate's diploma (e.g. <strong>CNC-2026-8801</strong>) to query the registry.
        </p>

        <form onSubmit={handleVerify} style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="e.g. CNC-2026-8801"
            value={certNumber}
            onChange={(e) => setCertNumber(e.target.value)}
            required
            style={{
              flexGrow: 1,
              padding: '12px 15px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--bg-tertiary)',
              border: '1px solid var(--border-light)',
              color: 'white',
              outline: 'none',
              fontSize: '14px'
            }}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="hero-btn"
            style={{ padding: '12px 25px', borderRadius: 'var(--radius-sm)', display: 'flex', gap: '8px', alignItems: 'center' }}
          >
            {loading ? 'Verifying...' : <><Search size={16} /> Verify</>}
          </button>
        </form>

        {error && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', color: '#ef4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '15px', borderRadius: '4px', marginTop: '20px', fontSize: '13px' }}>
            <XCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Verified Certificate Card Layout */}
      {certificate && (
        <div className="glass-panel animate-fade-in-up" style={{
          maxWidth: '750px',
          margin: '40px auto 0',
          padding: '40px',
          border: '2px solid var(--success)',
          backgroundImage: 'radial-gradient(circle at top right, rgba(16, 185, 129, 0.05), transparent)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Watermark badge */}
          <div style={{ position: 'absolute', right: '-40px', bottom: '-40px', opacity: 0.04, transform: 'rotate(-15deg)', color: 'white', pointerEvents: 'none' }}>
            <ShieldCheck size={300} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', borderBottom: '1px solid var(--border-light)', paddingBottom: '20px', marginBottom: '30px' }}>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--success)', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontWeight: '700', textTransform: 'uppercase' }}>
                ✓ Official Verification Match
              </span>
              <h2 style={{ fontSize: '24px', marginTop: '10px', color: 'white' }}>CNC Academy Certification Registry</h2>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--text-muted)' }}>
              <p>Verify Code: <strong>{certificate.certificateNumber}</strong></p>
              <p>Status: <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{certificate.status}</span></p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
                <FileText size={18} style={{ color: 'var(--accent)' }} />
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Recipient Candidate</span>
                  <strong style={{ fontSize: '16px', color: 'white' }}>{certificate.studentName}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
                <Award size={18} style={{ color: 'var(--accent)' }} />
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Course Curriculum</span>
                  <strong style={{ fontSize: '16px', color: 'white' }}>{certificate.course}</strong>
                </div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
                <Calendar size={18} style={{ color: 'var(--accent)' }} />
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Date of Issue</span>
                  <strong style={{ fontSize: '16px', color: 'white' }}>{certificate.issueDate}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '20px' }}>
                <Award size={18} style={{ color: 'var(--accent)' }} />
                <div>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Academic Grade</span>
                  <strong style={{ fontSize: '16px', color: 'white' }}>{certificate.grade}</strong>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              <p>CNC Academy Registrar, New Delhi</p>
              <p>Affiliated with Cloud & Network Integration Laboratories</p>
            </div>
            {/* Stamp mock */}
            <div style={{ border: '2px solid rgba(224, 122, 43, 0.4)', borderRadius: '50%', width: '70px', height: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyCenter: 'center', transform: 'rotate(-10deg)', color: 'rgba(224, 122, 43, 0.6)', fontSize: '8px', fontWeight: 'bold', textTransform: 'uppercase', padding: '10px 0' }}>
              <span style={{ margin: '0 auto' }}>CNC</span>
              <span style={{ margin: '0 auto', fontSize: '6px' }}>VERIFIED</span>
              <span style={{ margin: '0 auto' }}>2026</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ECertificate;
