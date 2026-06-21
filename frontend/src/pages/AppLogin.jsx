import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth, API_BASE } from '../context/AuthContext';
import { ShieldCheck, BookOpen, Clock, Activity, Award, User, Settings, LogOut, CheckCircle, PlusCircle, LayoutDashboard, KeyRound } from 'lucide-react';

const AppLogin = () => {
  const { user, login, register, logout, loading, error, setError } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Tab state: 'login' | 'register'
  const [activeTab, setActiveTab] = useState('login');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');

  // Dashboard Sidebar Selection: 'overview' | 'courses' | 'bookings' | 'certificate' | 'settings'
  const [selectedPanel, setSelectedPanel] = useState('overview');

  // Bookings list state
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Clear errors when switching tabs
  useEffect(() => {
    setError(null);
  }, [activeTab, setError]);

  // Load bookings if student is logged in
  useEffect(() => {
    if (user && selectedPanel === 'bookings') {
      const fetchBookings = async () => {
        setLoadingBookings(true);
        try {
          const token = localStorage.getItem('token');
          const res = await fetch(`${API_BASE}/api/bookings/my-bookings`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          const data = await res.json();
          if (data.success) {
            setBookings(data.bookings);
          }
        } catch (err) {
          console.error("Error loading user bookings:", err);
        } finally {
          setLoadingBookings(false);
        }
      };
      fetchBookings();
    }
  }, [user, selectedPanel]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const success = await login(loginEmail, loginPass);
    if (success) {
      const redirect = searchParams.get('redirect');
      if (redirect) {
        navigate(`/${redirect}`);
      }
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const success = await register(regName, regEmail, regPass);
    if (success) {
      const redirect = searchParams.get('redirect');
      if (redirect) {
        navigate(`/${redirect}`);
      }
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '60vh', justifyContent: 'center', alignItems: 'center' }}>
        <div className="spinner" style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
      </div>
    );
  }

  // Render Student Portal Dashboard if user is logged in
  if (user) {
    return (
      <div className="dashboard-container">
        {/* Sidebar Nav */}
        <aside className="dashboard-sidebar">
          <div className="profile-card">
            <div className="profile-avatar-circle">
              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <div className="profile-meta">
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </div>
          </div>

          <nav className="sidebar-nav">
            <button 
              className={`sidebar-link ${selectedPanel === 'overview' ? 'active' : ''}`}
              onClick={() => setSelectedPanel('overview')}
            >
              <LayoutDashboard size={18} /> Overview
            </button>
            <button 
              className={`sidebar-link ${selectedPanel === 'courses' ? 'active' : ''}`}
              onClick={() => setSelectedPanel('courses')}
            >
              <BookOpen size={18} /> My Courses
            </button>
            <button 
              className={`sidebar-link ${selectedPanel === 'bookings' ? 'active' : ''}`}
              onClick={() => setSelectedPanel('bookings')}
            >
              <Clock size={18} /> My Rack Bookings
            </button>
            <button 
              className={`sidebar-link ${selectedPanel === 'certificate' ? 'active' : ''}`}
              onClick={() => setSelectedPanel('certificate')}
            >
              <Award size={18} /> Credentials / E-Cert
            </button>
            <button 
              className={`sidebar-link logout-btn`}
              onClick={logout}
            >
              <LogOut size={18} /> Log Out
            </button>
          </nav>
        </aside>

        {/* Content Panel Area */}
        <main className="dashboard-content">
          <div className="glow-spot" style={{ right: '5%', bottom: '5%' }}></div>

          {/* OVERVIEW PANEL */}
          {selectedPanel === 'overview' && (
            <div>
              <h2 className="dashboard-header-title">Welcome back, {user.name.split(' ')[0]}!</h2>
              <p className="dashboard-header-subtitle">Your student progress statistics and lab activities overview.</p>

              <div className="dashboard-overview-grid">
                <div className="stat-widget glass-panel">
                  <div className="stat-widget-icon"><BookOpen /></div>
                  <div className="stat-widget-info">
                    <h3>{user.enrolledCourses ? user.enrolledCourses.length : 0}</h3>
                    <p>Enrolled Courses</p>
                  </div>
                </div>

                <div className="stat-widget glass-panel">
                  <div className="stat-widget-icon"><Clock /></div>
                  <div className="stat-widget-info">
                    <h3>Active</h3>
                    <p>Laboratory Access</p>
                  </div>
                </div>

                <div className="stat-widget glass-panel">
                  <div className="stat-widget-icon"><Award /></div>
                  <div className="stat-widget-info">
                    <h3>{user.certificateCode ? 'Verified' : 'In Progress'}</h3>
                    <p>CCIE Diploma Registry</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', flexWrap: 'wrap' }}>
                <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontSize: '18px', marginBottom: '15px' }}>Current Active Session</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', backgroundColor: 'rgba(59, 82, 226, 0.05)', borderRadius: '6px', border: '1px solid rgba(59, 82, 226, 0.1)' }}>
                    <Activity size={24} style={{ color: 'var(--accent)', animation: 'pulse 1.5s infinite' }} />
                    <div>
                      <strong style={{ fontSize: '14px', color: 'white', display: 'block' }}>F5 BIG-IP Lab Infrastructure</strong>
                      <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Status: Active connection node.</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '15px' }}>
                    Connect to our virtual gateway using your Cisco AnyConnect credentials. Ensure you terminate all Telnet sessions when your slot ends.
                  </p>
                  <button className="hero-btn" style={{ marginTop: '20px', padding: '10px 20px', fontSize: '13px' }} onClick={() => setSelectedPanel('bookings')}>View Connection Profile</button>
                </div>

                <div className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', gap: '15px' }}>
                  <h3 style={{ fontSize: '18px' }}>Need More Lab Time?</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Book another isolated networking rack session. Select from Palo Alto PA-220, F5 BIG-IP, or Cisco routers.
                  </p>
                  <button 
                    className="hero-btn" 
                    style={{ padding: '10px 20px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}
                    onClick={() => navigate('/rack-rental')}
                  >
                    <PlusCircle size={16} /> Book Rack Rental
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MY COURSES PANEL */}
          {selectedPanel === 'courses' && (
            <div>
              <h2 className="dashboard-header-title">My Enrolled Courses</h2>
              <p className="dashboard-header-subtitle">Access your course resources, syllabus materials, and progress status.</p>

              <div className="enrolled-grid">
                {user.enrolledCourses && user.enrolledCourses.map((cName, idx) => (
                  <div key={idx} className="enrolled-card glass-panel" style={{ border: '1px solid var(--border-light)' }}>
                    <div className="enrolled-card-header">
                      <div>
                        <span style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: '700' }}>ONLINE + PHYSICAL LAB</span>
                        <h3 style={{ marginTop: '5px' }}>{cName}</h3>
                      </div>
                      <div style={{ color: 'var(--success)' }}><CheckCircle size={20} /></div>
                    </div>
                    
                    <div style={{ margin: '15px 0' }}>
                      <div className="progress-info">
                        <span>Lab Completion</span>
                        <span>{idx === 0 ? '75%' : idx === 1 ? '40%' : '100%'}</span>
                      </div>
                      <div className="course-progress-bar-container">
                        <div className="course-progress-bar-fill" style={{ width: idx === 0 ? '75%' : idx === 1 ? '40%' : '100%' }}></div>
                      </div>
                    </div>

                    <div className="enrolled-card-footer">
                      <button 
                        className="btn-syllabus" 
                        onClick={() => navigate(`/courses?course=${encodeURIComponent(cName)}`)}
                      >
                        Syllabus details
                      </button>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Instructor: CNC Tech Lead</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY BOOKINGS PANEL */}
          {selectedPanel === 'bookings' && (
            <div>
              <h2 className="dashboard-header-title">My Lab Bookings</h2>
              <p className="dashboard-header-subtitle">Check your active and historical network rack session reservation logs.</p>

              {loadingBookings ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div className="spinner" style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent)', borderRadius: '50%', width: '30px', height: '30px', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
                </div>
              ) : bookings.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 40px', color: 'var(--text-secondary)' }}>
                  <h3>No rack bookings found</h3>
                  <p style={{ marginTop: '10px', fontSize: '14px' }}>You haven't reserved any hardware lab slots yet.</p>
                  <button className="hero-btn" style={{ marginTop: '20px' }} onClick={() => navigate('/rack-rental')}>Reserve Lab Slot</button>
                </div>
              ) : (
                <div>
                  {/* Connection Credentials Alert Card */}
                  <div className="glass-panel" style={{ padding: '20px', borderColor: 'var(--accent)', backgroundColor: 'rgba(224, 122, 43, 0.05)', marginBottom: '30px', display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                    <KeyRound size={24} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <div style={{ fontSize: '13px' }}>
                      <strong style={{ color: 'white', display: 'block', marginBottom: '4px' }}>VPN Credentials Notice</strong>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        To connect, load Cisco AnyConnect SSL VPN client. Log in with user: <code>student_{user.name.split(' ')[0].toLowerCase()}</code> and pass: <code>cnc_lab_2026</code>. Ensure you only log in during your confirmed slot window.
                      </p>
                    </div>
                  </div>

                  <div className="bookings-table-wrapper">
                    <table className="bookings-table">
                      <thead>
                        <tr>
                          <th>Hardware Rack</th>
                          <th>Date</th>
                          <th>Session Time</th>
                          <th>Cost</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking, idx) => (
                          <tr key={idx}>
                            <td><strong>{booking.rackType}</strong></td>
                            <td>{booking.date}</td>
                            <td>{booking.slot}</td>
                            <td style={{ color: 'var(--accent)', fontWeight: 'bold' }}>${booking.cost}</td>
                            <td>
                              <span className="status-badge confirmed">Confirmed</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CREDENTIALS/E-CERT PANEL */}
          {selectedPanel === 'certificate' && (
            <div>
              <h2 className="dashboard-header-title">Credentials & E-Certificates</h2>
              <p className="dashboard-header-subtitle">View and verify your CCIE academy graduation credentials.</p>

              {user.certificateCode ? (
                <div className="glass-panel" style={{ padding: '35px', maxWidth: '600px', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '25px' }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                      <Award size={32} style={{ margin: '0 auto' }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '20px', color: 'white' }}>Graduation Certificate Issued</h3>
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>Code: <strong>{user.certificateCode}</strong></p>
                    </div>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '25px', lineHeight: '1.6' }}>
                    Your diploma in <strong>BIG-IP F5 LTM & Job Guarantee MVIP</strong> has been published to our verified blockchain database. Sharing the code below allows recruitment managers to audit your scores.
                  </p>
                  <button 
                    className="hero-btn"
                    onClick={() => navigate(`/certificate?code=${user.certificateCode}`)}
                  >
                    Launch Certificate Audit
                  </button>
                </div>
              ) : (
                <div className="glass-panel" style={{ padding: '40px 30px', textAlign: 'center', color: 'var(--text-secondary)', maxWidth: '600px' }}>
                  <Award size={48} style={{ margin: '0 auto 20px', color: 'var(--text-muted)' }} />
                  <h3>No Certificate Published Yet</h3>
                  <p style={{ marginTop: '10px', fontSize: '14px' }}>
                    Certificates are auto-issued upon 100% course syllabus execution and instructor review validation. Keep up the high lab performance!
                  </p>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  // Render Login/Signup Tabs if not logged in
  return (
    <div className="container section-padding animate-fade-in" style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
      <div className="glow-spot" style={{ left: '30%', top: '20%' }}></div>

      <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '40px', border: '1px solid var(--border-light)' }}>
        
        {/* Toggle Switch */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', padding: '4px', marginBottom: '30px' }}>
          <button 
            onClick={() => setActiveTab('login')}
            style={{
              padding: '10px 0',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              backgroundColor: activeTab === 'login' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'login' ? 'white' : 'var(--text-secondary)',
              fontWeight: '600',
              fontSize: '14px',
              transition: 'all 0.2s ease'
            }}
          >
            Student Login
          </button>
          <button 
            onClick={() => setActiveTab('register')}
            style={{
              padding: '10px 0',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
              backgroundColor: activeTab === 'register' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'register' ? 'white' : 'var(--text-secondary)',
              fontWeight: '600',
              fontSize: '14px',
              transition: 'all 0.2s ease'
            }}
          >
            Create Account
          </button>
        </div>

        {activeTab === 'login' ? (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '8px', color: 'white' }}>Welcome to CNC Portal</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '25px' }}>Access lab connection credentials and syllabus details.</p>

            <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Student Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="student@cnc.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="password123"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                />
              </div>

              {error && <p style={{ fontSize: '12.5px', color: '#ef4444' }}>{error}</p>}

              <button type="submit" className="hero-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>Sign In</button>
            </form>

            <div style={{ marginTop: '25px', padding: '12px', border: '1px dashed var(--border-light)', borderRadius: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
              <strong>Demo Credentials:</strong><br />
              Email: <code>student@cnc.com</code> | Pass: <code>password123</code>
            </div>
          </div>
        ) : (
          <div>
            <h2 style={{ fontSize: '24px', marginBottom: '8px', color: 'white' }}>Create Student Profile</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '25px' }}>Register today to unlock 24/7 AnyConnect rack reservations.</p>

            <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Praveen Yadav"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="praveen@gmail.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Security Password</label>
                <input 
                  type="password" 
                  required
                  placeholder="Min 6 characters"
                  value={regPass}
                  onChange={(e) => setRegPass(e.target.value)}
                  style={{ width: '100%', padding: '12px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13.5px' }}
                />
              </div>

              {error && <p style={{ fontSize: '12.5px', color: '#ef4444' }}>{error}</p>}

              <button type="submit" className="hero-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}>Register Profile</button>
            </form>
          </div>
        )}
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>
    </div>
  );
};

export default AppLogin;
