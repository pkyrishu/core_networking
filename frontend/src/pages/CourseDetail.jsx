import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, BookOpen, AlertCircle, CheckCircle, ChevronDown, ChevronUp, Send, Server, Shield, Network, Play } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [enrollSuccess, setEnrollSuccess] = useState('');
  const [enrollError, setEnrollError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    const fetchCourseData = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/courses`);
        const data = await res.json();
        if (data.success) {
          // Find by _id or title (slugified or exact)
          const found = data.courses.find(c => 
            c._id === courseId || 
            c.title.replace(/\s+/g, '-').toLowerCase() === courseId.toLowerCase() ||
            c.title.toLowerCase() === courseId.toLowerCase()
          );
          if (found) {
            setCourse(found);
          } else {
            console.error("Course not found: ", courseId);
          }
        }
      } catch (err) {
        console.error("Error loading course details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourseData();
  }, [courseId]);

  const handleEnrollSubmit = async (e) => {
    e.preventDefault();
    setEnrollError('');
    setEnrollSuccess('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE}/api/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: enrollForm.name,
          email: enrollForm.email,
          phone: enrollForm.phone,
          courseInterest: course.title,
          message: enrollForm.message || `Specialized course page inquiry for ${course.title}.`
        })
      });
      const data = await res.json();
      if (data.success) {
        setEnrollSuccess(data.message);
        setEnrollForm({ name: '', email: '', phone: '', message: '' });
      } else {
        setEnrollError(data.message || 'Submission failed');
      }
    } catch (err) {
      setEnrollError('Connection to server failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--text-secondary)' }}>
        <div className="spinner" style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', marginBottom: '20px' }}></div>
        <p>Loading course information...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <div style={{ color: '#ef4444', marginBottom: '20px' }}>
          <AlertCircle size={64} style={{ margin: '0 auto' }} />
        </div>
        <h2 style={{ fontSize: '28px', color: 'var(--text-primary)' }}>Course Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '10px', marginBottom: '30px' }}>We couldn't retrieve the course catalog for "{courseId}". It may have been updated or removed.</p>
        <Link to="/courses" className="hero-btn" style={{ textDecoration: 'none' }}>
          <ArrowLeft size={16} style={{ marginRight: '8px' }} /> Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ left: '5%', top: '10%' }}></div>
      <div className="glow-spot" style={{ right: '10%', bottom: '20%' }}></div>

      {/* Breadcrumbs / Back button */}
      <div style={{ marginBottom: '30px' }}>
        <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = 'var(--primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
          <ArrowLeft size={16} /> Back to Courses
        </Link>
      </div>

      {/* Hero Header Component */}
      <div className="glass-panel" style={{ padding: '40px 30px', marginBottom: '40px', border: '1px solid var(--border-light)', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <span className="section-tag">{course.category} Certification Path</span>
          <h1 style={{ fontSize: '36px', fontWeight: '800', color: 'var(--text-primary)', marginTop: '10px', marginBottom: '20px' }}>{course.title}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: '1.6', marginBottom: '30px' }}>{course.description}</p>
          
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-primary)' }}>
              <Clock size={18} style={{ color: 'var(--accent)' }} />
              <span>Duration: <strong>{course.duration}</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-primary)' }}>
              <BookOpen size={18} style={{ color: 'var(--accent)' }} />
              <span>Lab Access: <strong>24/7 Physical Racks</strong></span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {course.demoVideoUrl ? (
            <div 
              onClick={() => setShowVideoModal(true)}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '340px',
                height: '200px',
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-light)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              {/* Simulated video thumbnail background with CSS */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', opacity: 0.8 }}></div>
              <div style={{ position: 'absolute', width: '50px', height: '50px', borderRadius: '50%', backgroundColor: 'var(--accent)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'white', zIndex: 2, boxShadow: '0 0 20px var(--accent-glow)' }}>
                <Play size={24} style={{ margin: '0 auto', transform: 'translateX(2px)' }} />
              </div>
              <span style={{ position: 'absolute', bottom: '15px', fontSize: '12px', fontWeight: '600', color: 'white', zIndex: 2 }}>Watch Class Demo Video</span>
            </div>
          ) : (
            <div style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--border-light)', borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)' }}>
              No Demo Video Available
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Content Details (Left) + Floating Booking/Inquiry (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.9fr', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          
          {/* Live Network Topology Diagram (SVG) */}
          <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Network size={20} style={{ color: 'var(--accent)' }} /> Physical Lab Network Topology
            </h3>
            
            <div style={{ 
              backgroundColor: 'var(--bg-primary)', 
              borderRadius: 'var(--radius-sm)', 
              padding: '20px', 
              border: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <svg width="100%" height="240" viewBox="0 0 600 240" fill="none">
                {/* SVG Definitions for Gradients / Markers */}
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
                  </marker>
                  <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.8" />
                  </linearGradient>
                </defs>

                {/* Animated active traffic paths */}
                <path d="M 100 120 L 220 120" stroke="url(#glow-grad)" strokeWidth="2" strokeDasharray="5 5" style={{ animation: 'dashFlow 3s linear infinite' }} />
                <path d="M 220 120 L 380 60" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 5" style={{ animation: 'dashFlow 3s linear infinite' }} />
                <path d="M 220 120 L 380 180" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 5" style={{ animation: 'dashFlow 3s linear infinite' }} />
                <path d="M 380 60 L 500 120" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" style={{ animation: 'dashFlow 3s linear infinite' }} />
                <path d="M 380 180 L 500 120" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" style={{ animation: 'dashFlow 3s linear infinite' }} />

                {/* Node 1: WAN Edge */}
                <circle cx="100" cy="120" r="28" fill="var(--primary)" stroke="var(--primary)" strokeWidth="2" />
                <text x="100" y="115" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">WAN</text>
                <text x="100" y="128" fill="#e2e8f0" fontSize="9" textAnchor="middle">Edge Provider</text>
 
                 {/* Node 2: Firewall Gate */}
                <circle cx="220" cy="120" r="28" fill="var(--primary)" stroke="var(--primary)" strokeWidth="2" />
                <text x="220" y="115" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">FIREWALL</text>
                <text x="220" y="128" fill="var(--accent)" fontSize="9" textAnchor="middle">NGFW Active</text>
 
                 {/* Node 3: Core Router */}
                <circle cx="380" cy="60" r="28" fill="var(--primary)" stroke="var(--accent)" strokeWidth="2" />
                <text x="380" y="55" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">ROUTER</text>
                <text x="380" y="68" fill="#e2e8f0" fontSize="9" textAnchor="middle">Ospf/Bgp Core</text>
 
                 {/* Node 4: BIG-IP F5 LTM */}
                <circle cx="380" cy="180" r="28" fill="var(--primary)" stroke="var(--accent)" strokeWidth="2" />
                <text x="380" y="175" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">F5 LTM</text>
                <text x="380" y="188" fill="#e2e8f0" fontSize="9" textAnchor="middle">Load Balancer</text>
 
                 {/* Node 5: Physical Core Servers */}
                <circle cx="500" cy="120" r="28" fill="var(--primary)" stroke="var(--primary)" strokeWidth="2" />
                <text x="500" y="115" fill="white" fontSize="10" textAnchor="middle" fontWeight="bold">SERVERS</text>
                <text x="500" y="128" fill="#e2e8f0" fontSize="9" textAnchor="middle">Lab Targets</text>
 
                 {/* Legend or Title */}
                <text x="15" y="25" fill="var(--text-muted)" fontSize="9" fontWeight="500">DYNAMIC TOPOLOGY MONITOR v1.0</text>
              </svg>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginTop: '12px', textAlign: 'center', fontStyle: 'italic' }}>
              Interactive Sandbox setup. Real equipment runs Palo Alto/FortiGate Firewalls routing dynamically to LTM/GTM Pools.
            </p>
          </div>

          {/* Prerequisites Section */}
          <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '20px' }}>Course Prerequisites</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              {course.prerequisites && course.prerequisites.length > 0 ? (
                course.prerequisites.map((prereq, index) => (
                  <div key={index} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{prereq}</span>
                  </div>
                ))
              ) : (
                <>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Basic networking concepts</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <CheckCircle size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Familiarity with IP addressing</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Syllabus Accordion Section */}
          <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '20px' }}>Weekly Training Syllabus</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {course.detailedSyllabus && course.detailedSyllabus.length > 0 ? (
                course.detailedSyllabus.map((weekText, index) => {
                  const isOpened = activeAccordion === index;
                  // Split the header and details (assuming structure like "Week X: Header details")
                  const parts = weekText.split(':');
                  const weekHeader = parts[0] || `Week ${index + 1}`;
                  const weekDetail = parts.slice(1).join(':') || weekText;

                  return (
                    <div 
                      key={index} 
                      style={{ 
                        border: '1px solid var(--border-light)', 
                        borderRadius: 'var(--radius-sm)', 
                        overflow: 'hidden',
                        backgroundColor: isOpened ? 'rgba(255,255,255,0.02)' : 'transparent' 
                      }}
                    >
                      <button 
                        onClick={() => setActiveAccordion(isOpened ? -1 : index)}
                        style={{ 
                          width: '100%', 
                          padding: '15px 20px', 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center', 
                          background: 'none', 
                          border: 'none', 
                          color: 'var(--text-primary)', 
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontWeight: '600',
                          fontSize: '15px'
                        }}
                      >
                        <span>{weekHeader}</span>
                        {isOpened ? <ChevronUp size={18} style={{ color: 'var(--accent)' }} /> : <ChevronDown size={18} style={{ color: 'var(--text-primary)' }} />}
                      </button>
                      
                      {isOpened && (
                        <div style={{ padding: '15px 20px 20px', borderTop: '1px solid var(--border-light)', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', animation: 'slideDown 0.2s ease-out' }}>
                          <p>{weekDetail.trim()}</p>
                          <div style={{ marginTop: '15px', display: 'flex', gap: '15px', fontSize: '12px', color: 'var(--text-muted)' }}>
                            <span><strong>Labs:</strong> 4 Practical Implementations</span>
                            <span>|</span>
                            <span><strong>Audit:</strong> 1 Troubleshooting Drill</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>No syllabus details uploaded yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (Floating inquiry card) */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '30px', position: 'sticky', top: '100px' }}>
          
          {/* Quick Rack Booking Card */}
          <div className="glass-panel" style={{ padding: '25px', border: '1px solid var(--border-light)', background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.05) 0%, rgba(255, 255, 255, 0.6) 100%)' }}>
            <h4 style={{ fontSize: '16px', color: 'var(--text-primary)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Server size={18} style={{ color: 'var(--accent)' }} /> Need Live Rack Practice?
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '15px' }}>
              Practice configurations directly on our premium racks. Reserve your remote practice slot for {course.title} lab tasks.
            </p>
            <Link to="/rack-rental" className="hero-btn" style={{ width: '100%', padding: '10px', fontSize: '13px', textDecoration: 'none', display: 'inline-flex', justifyContent: 'center', borderRadius: 'var(--radius-sm)' }}>
              Book Rack Rental Slot
            </Link>
          </div>

          {/* Floating Inquiry Form Card */}
          <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-active)' }}>
            <h3 style={{ fontSize: '18px', color: 'var(--text-primary)', marginBottom: '20px', textAlign: 'center' }}>Inquire About Course</h3>
 
             {enrollSuccess ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ color: 'var(--success)', marginBottom: '15px', display: 'flex', justifyContent: 'center' }}>
                  <CheckCircle size={48} />
                </div>
                <h4 style={{ fontSize: '16px', color: 'var(--text-primary)', marginBottom: '8px' }}>Inquiry Received</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: '1.4' }}>{enrollSuccess}</p>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Your Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={enrollForm.name} 
                    onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '13px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Your Email *</label>
                  <input 
                    type="email" 
                    required 
                    value={enrollForm.email} 
                    onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '13px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Phone Number *</label>
                  <input 
                    type="tel" 
                    required 
                    value={enrollForm.phone} 
                    onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '13px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Message / Queries</label>
                  <textarea 
                    rows="3" 
                    value={enrollForm.message} 
                    onChange={(e) => setEnrollForm({ ...enrollForm, message: e.target.value })}
                    placeholder={`Interested in enrolling for ${course.title}...`}
                    style={{ width: '100%', padding: '10px 12px', fontSize: '13px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }}
                  ></textarea>
                </div>

                {enrollError && <p style={{ fontSize: '11px', color: '#ef4444' }}>{enrollError}</p>}

                <button 
                  type="submit" 
                  disabled={submitting}
                  className="hero-btn" 
                  style={{ width: '100%', padding: '11px', fontSize: '13px', borderRadius: 'var(--radius-sm)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                >
                  {submitting ? 'Sending...' : <><Send size={14} /> Submit Counselor Request</>}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>

      {/* Video Modal Overlay */}
      {showVideoModal && course.demoVideoUrl && (
        <div className="video-modal-overlay" onClick={() => setShowVideoModal(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setShowVideoModal(false)}
              style={{
                position: 'absolute',
                top: '-35px',
                right: '0',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '14px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              Close Window [X]
            </button>
            <div className="video-iframe-container">
              <iframe 
                src={course.demoVideoUrl} 
                title={`${course.title} Demo Video`}
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;
