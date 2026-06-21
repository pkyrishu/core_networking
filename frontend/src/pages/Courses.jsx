import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, Clock, Filter, Search, X, Check, Settings, Lightbulb, Cpu, Server, Monitor, Lock, User, Globe, Play } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  
  // Selected course for syllabus modal
  const [selectedCourse, setSelectedCourse] = useState(null);
  
  // Enrollment form state
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [enrollSuccess, setEnrollSuccess] = useState('');
  const [enrollError, setEnrollError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const courseCardsRef = useRef({});

  // Helper to dynamically get screenshot-accurate icons, watermarks and button labels
  const getCourseMeta = (title, category) => {
    let icon = <Settings size={22} />;
    let watermark = "NET";
    let btnLabel = "Learn More";

    const titleLower = title.toLowerCase();

    if (titleLower.includes('f5-ltm')) {
      icon = <Settings size={22} />;
      watermark = "F5";
      btnLabel = "Learn LTM";
    } else if (titleLower.includes('f5-gtm')) {
      icon = <Settings size={22} />;
      watermark = "F5";
      btnLabel = "Learn GTM";
    } else if (titleLower.includes('f5-asm')) {
      icon = <Settings size={22} />;
      watermark = "F5";
      btnLabel = "Enroll in ASM";
    } else if (titleLower.includes('paloalto')) {
      icon = <Settings size={22} />;
      watermark = "FW";
      btnLabel = "Enroll in PaloAlto";
    } else if (titleLower.includes('fortigate')) {
      icon = <Settings size={22} />;
      watermark = "FW";
      btnLabel = "Enroll in Fortigate";
    } else if (titleLower.includes('asa')) {
      icon = <Settings size={22} />;
      watermark = "FW";
      btnLabel = "Enroll in ASA";
    } else if (titleLower.includes('networking')) {
      icon = <Lightbulb size={22} />;
      watermark = "CISCO";
      btnLabel = "Take Your First Step";
    } else if (titleLower.includes('wireshark')) {
      icon = <Monitor size={22} />;
      watermark = "SHARK";
      btnLabel = "Enroll In Wireshark";
    } else if (titleLower.includes('sdwan')) {
      icon = <Globe size={22} />;
      watermark = "FW";
      btnLabel = "Get SDWAN Training";
    } else if (titleLower.includes('bgp') || titleLower.includes('mpls')) {
      icon = <Check size={22} />;
      watermark = "CISCO";
      btnLabel = "Learn BGP/MPLS";
    } else if (titleLower.includes('ceh')) {
      icon = <User size={22} />;
      watermark = "SEC";
      btnLabel = "Be A Certified Hacker";
    } else if (titleLower.includes('security')) {
      icon = <Lock size={22} />;
      watermark = "SEC";
      btnLabel = "Learn Security";
    } else if (category === 'Web-Development') {
      icon = <Cpu size={22} />;
      watermark = "CODE";
    } else if (category === 'Automation') {
      icon = <Cpu size={22} />;
      watermark = "AUTO";
    } else if (category === 'DC') {
      icon = <Server size={22} />;
      watermark = "DC";
    }

    return { icon, watermark, btnLabel };
  };

  // Helper to dynamically render themed card header SVGs representing course topics
  // Helper to dynamically render themed card header SVGs representing course topics
  const getCourseHeaderSVG = (title, category) => {
    const titleLower = title.toLowerCase();
    const categoryLower = category.toLowerCase();

    // 1. F5 / MultiVendor
    if (titleLower.includes('f5') || titleLower.includes('mvip')) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '100%' }}>
          <rect width="320" height="140" fill="url(#f5Grad_c)" />
          <defs>
            <linearGradient id="f5Grad_c" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--bg-secondary)" />
              <stop offset="1" stopColor="var(--accent-glow)" />
            </linearGradient>
          </defs>
          <path d="M 0 20 H 320 M 0 40 H 320 M 0 60 H 320 M 0 80 H 320 M 0 100 H 320 M 0 120 H 320" stroke="var(--border-light)" strokeWidth="1" />
          <path d="M 40 0 V 140 M 80 0 V 140 M 120 0 V 140 M 160 0 V 140 M 200 0 V 140 M 240 0 V 140 M 280 0 V 140" stroke="var(--border-light)" strokeWidth="1" />
          <circle cx="160" cy="70" r="18" fill="var(--accent)" opacity="0.95" />
          <circle cx="160" cy="70" r="12" fill="var(--bg-secondary)" />
          <rect x="50" y="55" width="40" height="30" rx="3" fill="var(--primary)" />
          <line x1="55" y1="65" x2="85" y2="65" stroke="white" strokeWidth="2" />
          <line x1="55" y1="75" x2="75" y2="75" stroke="white" strokeWidth="2" />
          <rect x="230" y="25" width="40" height="30" rx="3" fill="var(--accent)" />
          <line x1="235" y1="35" x2="265" y2="35" stroke="white" strokeWidth="2" />
          <line x1="235" y1="45" x2="255" y2="45" stroke="white" strokeWidth="2" />
          <rect x="230" y="85" width="40" height="30" rx="3" fill="var(--accent)" />
          <line x1="235" y1="95" x2="265" y2="95" stroke="white" strokeWidth="2" />
          <line x1="235" y1="105" x2="255" y2="105" stroke="white" strokeWidth="2" />
          <path d="M 90 70 L 142 70" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 178 60 L 230 40" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 178 80 L 230 100" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="116" cy="70" r="3" fill="var(--accent)" />
          <circle cx="204" cy="50" r="3" fill="var(--primary)" />
          <circle cx="204" cy="90" r="3" fill="var(--primary)" />
          <text x="160" y="125" fill="var(--text-secondary)" fontSize="10" textAnchor="middle" fontWeight="bold" letterSpacing="2">TRAFFIC CONTROLLER</text>
        </svg>
      );
    }

    // 2. PaloAlto / FortiGate / ASA / Security
    if (titleLower.includes('paloalto') || titleLower.includes('fortigate') || titleLower.includes('asa') || titleLower.includes('security') || titleLower.includes('ceh')) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '100%' }}>
          <rect width="320" height="140" fill="url(#secGrad_c)" />
          <defs>
            <linearGradient id="secGrad_c" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--bg-secondary)" />
              <stop offset="1" stopColor="var(--primary-glow)" />
            </linearGradient>
          </defs>
          <path d="M 0 20 H 320 M 0 40 H 320 M 0 60 H 320 M 0 80 H 320 M 0 100 H 320 M 0 120 H 320" stroke="var(--border-light)" strokeWidth="1" />
          <path d="M 40 0 V 140 M 80 0 V 140 M 120 0 V 140 M 160 0 V 140 M 200 0 V 140 M 240 0 V 140 M 280 0 V 140" stroke="var(--border-light)" strokeWidth="1" />
          <path d="M 160 35 L 200 50 V 80 C 200 100 180 112 160 118 C 140 112 120 100 120 80 V 50 L 160 35 Z" fill="var(--primary-glow)" stroke="var(--primary)" strokeWidth="2.5" />
          <rect x="152" y="70" width="16" height="12" rx="2" fill="var(--primary)" />
          <path d="M 155 70 V 64 C 155 61 157.5 59 160 59 C 162.5 59 165 61 165 64 V 70" stroke="var(--primary)" strokeWidth="2.5" fill="none" />
          <path d="M 60 70 H 115" stroke="var(--primary-glow)" strokeWidth="1.5" />
          <path d="M 205 70 H 260" stroke="var(--primary-glow)" strokeWidth="1.5" />
          <circle cx="85" cy="70" r="3" fill="var(--primary)" />
          <circle cx="235" cy="70" r="3" fill="var(--accent)" />
          <text x="160" y="130" fill="var(--text-secondary)" fontSize="10" textAnchor="middle" fontWeight="bold" letterSpacing="2">FIREWALL GATEWAY</text>
        </svg>
      );
    }

    // 3. Routing / Switching / Enterprise
    if (categoryLower.includes('enterprise') || titleLower.includes('bgp') || titleLower.includes('mpls') || titleLower.includes('networking')) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '100%' }}>
          <rect width="320" height="140" fill="url(#netGrad_c)" />
          <defs>
            <linearGradient id="netGrad_c" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--bg-secondary)" />
              <stop offset="1" stopColor="var(--accent-glow)" />
            </linearGradient>
          </defs>
          <path d="M 0 20 H 320 M 0 40 H 320 M 0 60 H 320 M 0 80 H 320 M 0 100 H 320 M 0 120 H 320" stroke="var(--border-light)" strokeWidth="1" />
          <path d="M 40 0 V 140 M 80 0 V 140 M 120 0 V 140 M 160 0 V 140 M 200 0 V 140 M 240 0 V 140 M 280 0 V 140" stroke="var(--border-light)" strokeWidth="1" />
          <circle cx="70" cy="50" r="8" fill="var(--accent)" />
          <circle cx="70" cy="50" r="14" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="160" cy="90" r="12" fill="var(--primary)" />
          <circle cx="160" cy="90" r="18" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="250" cy="45" r="8" fill="var(--accent)" />
          <circle cx="250" cy="45" r="14" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="130" cy="35" r="5" fill="var(--text-muted)" />
          <circle cx="200" cy="105" r="5" fill="var(--text-muted)" />
          <line x1="70" y1="50" x2="160" y2="90" stroke="var(--primary)" strokeWidth="1.5" opacity="0.3" />
          <line x1="250" y1="45" x2="160" y2="90" stroke="var(--primary)" strokeWidth="1.5" opacity="0.3" />
          <line x1="130" y1="35" x2="70" y2="50" stroke="var(--primary)" strokeWidth="1" opacity="0.2" />
          <line x1="130" y1="35" x2="250" y2="45" stroke="var(--primary)" strokeWidth="1" opacity="0.2" />
          <line x1="200" y1="105" x2="160" y2="90" stroke="var(--primary)" strokeWidth="1" opacity="0.2" />
          <circle cx="115" cy="70" r="4" fill="var(--primary)" />
          <circle cx="205" cy="67" r="4" fill="var(--accent)" />
          <text x="160" y="130" fill="var(--text-secondary)" fontSize="10" textAnchor="middle" fontWeight="bold" letterSpacing="2">ENTERPRISE TOPOLOGY</text>
        </svg>
      );
    }

    // 4. Web Development / Coding
    if (categoryLower.includes('web') || titleLower.includes('html') || titleLower.includes('php') || titleLower.includes('mysql') || titleLower.includes('node') || titleLower.includes('mongo')) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '100%' }}>
          <rect width="320" height="140" fill="url(#codeGrad_c)" />
          <defs>
            <linearGradient id="codeGrad_c" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--bg-secondary)" />
              <stop offset="1" stopColor="var(--primary-glow)" />
            </linearGradient>
          </defs>
          <rect x="40" y="25" width="240" height="90" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-light)" strokeWidth="2" />
          <rect x="40" y="25" width="240" height="18" rx="6" fill="var(--bg-secondary)" />
          <circle cx="52" cy="34" r="3" fill="#ef4444" />
          <circle cx="62" cy="34" r="3" fill="#eab308" />
          <circle cx="72" cy="34" r="3" fill="#22c55e" />
          <text x="55" y="60" fill="var(--primary)" fontSize="10" fontFamily="monospace">&lt;const App = () =&gt; &#125;</text>
          <text x="70" y="75" fill="var(--accent)" fontSize="10" fontFamily="monospace">return &lt;Router /&gt;;</text>
          <text x="55" y="90" fill="var(--primary)" fontSize="10" fontFamily="monospace">&#125;;</text>
          <text x="160" y="130" fill="var(--text-secondary)" fontSize="10" textAnchor="middle" fontWeight="bold" letterSpacing="2">SOFTWARE ENGINEERING</text>
        </svg>
      );
    }

    // Default or datacenter / automation
    return (
      <svg width="100%" height="100%" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '100%' }}>
        <rect width="320" height="140" fill="url(#dcGrad_c)" />
        <defs>
          <linearGradient id="dcGrad_c" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--bg-secondary)" />
            <stop offset="1" stopColor="var(--accent-glow)" />
          </linearGradient>
        </defs>
        <rect x="50" y="20" width="60" height="100" rx="3" fill="var(--bg-secondary)" stroke="var(--border-light)" strokeWidth="1.5" />
        <rect x="55" y="30" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="55" y="45" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="55" y="60" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="55" y="75" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="55" y="90" width="50" height="10" fill="var(--bg-tertiary)" />
        
        <rect x="130" y="20" width="60" height="100" rx="3" fill="var(--bg-secondary)" stroke="var(--primary)" strokeWidth="2" />
        <rect x="135" y="30" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="135" y="45" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="135" y="60" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="135" y="75" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="135" y="90" width="50" height="10" fill="var(--bg-tertiary)" />
        <circle cx="145" cy="35" r="2" fill="var(--primary)" />
        <circle cx="145" cy="50" r="2" fill="var(--accent)" />
        <circle cx="145" cy="65" r="2" fill="var(--accent)" />
        <circle cx="145" cy="80" r="2" fill="var(--accent)" />
        <circle cx="145" cy="95" r="2" fill="var(--accent)" />

        <rect x="210" y="20" width="60" height="100" rx="3" fill="var(--bg-secondary)" stroke="var(--border-light)" strokeWidth="1.5" />
        <rect x="215" y="30" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="215" y="45" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="215" y="60" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="215" y="75" width="50" height="10" fill="var(--bg-tertiary)" />
        <rect x="215" y="90" width="50" height="10" fill="var(--bg-tertiary)" />
        <text x="160" y="130" fill="var(--text-secondary)" fontSize="10" textAnchor="middle" fontWeight="bold" letterSpacing="2">CLOUD DATA CENTER</text>
      </svg>
    );
  };

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/courses`);
        const data = await res.json();
        if (data.success) {
          setCourses(data.courses);
          setFilteredCourses(data.courses);
          
          // Deduplicate categories
          const cats = ['All', ...new Set(data.courses.map(c => c.category))];
          setCategories(cats);
        }
      } catch (err) {
        console.error("Error loading courses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Handle routing queries
  useEffect(() => {
    if (courses.length === 0) return;

    const queryParams = new URLSearchParams(location.search);
    const categoryQuery = queryParams.get('category');
    const courseQuery = queryParams.get('course');
    const searchQueryParam = queryParams.get('search');

    let tempCourses = [...courses];

    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
      tempCourses = tempCourses.filter(c => c.category === categoryQuery);
    } else {
      setSelectedCategory('All');
    }

    if (searchQueryParam) {
      setSearchQuery(searchQueryParam);
      tempCourses = tempCourses.filter(c => 
        c.title.toLowerCase().includes(searchQueryParam.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQueryParam.toLowerCase())
      );
    } else {
      setSearchQuery('');
    }

    setFilteredCourses(tempCourses);

    if (courseQuery) {
      const course = courses.find(c => c.title.toLowerCase() === courseQuery.toLowerCase());
      if (course) {
        setSelectedCourse(course);
        // Scroll to card
        setTimeout(() => {
          const cardEl = courseCardsRef.current[course.title];
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            cardEl.style.borderColor = 'var(--accent)';
            cardEl.style.boxShadow = '0 0 25px var(--accent-glow)';
            setTimeout(() => {
              cardEl.style.borderColor = '';
              cardEl.style.boxShadow = '';
            }, 3000);
          }
        }, 100);
      }
    }
  }, [location.search, courses]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      navigate('/courses');
    } else {
      navigate(`/courses?category=${encodeURIComponent(cat)}`);
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim()) {
      navigate(`/courses?search=${encodeURIComponent(val)}`);
    } else {
      navigate('/courses');
    }
  };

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
          courseInterest: selectedCourse.title,
          message: enrollForm.message || `Enrollment request for ${selectedCourse.title}.`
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

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ right: '5%', top: '15%' }}></div>
      
      <div className="section-header">
        <span className="section-tag">CNC Training Catalog</span>
        <h2 className="section-title">Upgrade Your Skills</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Explore dynamic curriculum lists verified by network security leads.</p>
      </div>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', marginTop: '40px' }}>
        {/* Sidebar Filters */}
        <aside className="glass-panel" style={{ width: '280px', padding: '25px', height: 'fit-content', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border-light)', paddingBottom: '15px' }}>
            <Filter size={18} style={{ color: 'var(--accent)' }} />
            <h3 style={{ fontSize: '18px' }}>Filters</h3>
          </div>

          {/* Search bar */}
          <div style={{ position: 'relative', marginBottom: '25px' }}>
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={handleSearchChange}
              style={{
                width: '100%',
                padding: '12px 15px 12px 40px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-tertiary)',
                border: '1px solid var(--border-light)',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '14px'
              }}
            />
            <Search size={16} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          </div>

          {/* Categories list */}
          <h4 style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Categories</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {categories.map((cat, idx) => (
              <button 
                key={idx}
                onClick={() => handleCategorySelect(cat)}
                style={{
                  textAlign: 'left',
                  padding: '10px 15px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  backgroundColor: selectedCategory === cat ? 'var(--primary)' : 'transparent',
                  color: selectedCategory === cat ? 'white' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontWeight: selectedCategory === cat ? '600' : '400',
                  transition: 'all 0.2s ease',
                  fontSize: '14px'
                }}
                className="filter-category-btn"
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Courses Listing */}
        <main style={{ flexGrow: 1, minWidth: '300px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px' }}>
              <div className="spinner" style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }}></div>
              <p style={{ color: 'var(--text-secondary)' }}>Loading courses...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 40px', color: 'var(--text-secondary)' }}>
              <h3>No courses found</h3>
              <p style={{ marginTop: '10px' }}>We couldn't find any courses matching your filters. Try selecting another category.</p>
              <button className="hero-btn" style={{ marginTop: '20px' }} onClick={() => handleCategorySelect('All')}>Clear Filters</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
              {filteredCourses.map((course, idx) => {
                const { icon } = getCourseMeta(course.title, course.category);
                return (
                  <div 
                    key={course.title}
                    ref={el => courseCardsRef.current[course.title] = el}
                    className="course-card-premium"
                    style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '395px' }}
                  >
                    {/* Card Top SVG Image Header */}
                    <div style={{ width: '100%', height: '135px', position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                      {getCourseHeaderSVG(course.title, course.category)}
                      {/* Floating Category Icon Badge */}
                      <div className="course-badge-icon" style={{ position: 'absolute', top: 0, right: '20px', zIndex: 10, borderRadius: '0 0 8px 8px' }}>
                        {icon}
                      </div>
                    </div>
                    
                    {/* Padded details container below the header image */}
                    <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{course.category}</span>
                        <h3 style={{ fontSize: '19px', marginTop: '5px', marginBottom: '8px', color: 'var(--text-primary)', fontWeight: '700' }}>{course.title}</h3>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '58px', marginBottom: '15px', lineHeight: '1.5' }}>
                          {course.description}
                        </p>
                      </div>

                      <div style={{ borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '15px', marginTop: '5px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#6b7280' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <Clock size={14} />
                            <span>{course.duration}</span>
                          </div>
                          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--accent)' }}>₹{course.price || 299}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                          <button 
                            className="course-btn-premium" 
                            onClick={() => navigate(`/course/${encodeURIComponent(course.title.replace(/\s+/g, '-').toLowerCase())}`)}
                            style={{ flex: 1, padding: '8px 12px', fontSize: '12px', justifyContent: 'center' }}
                          >
                            Syllabus & Info
                          </button>
                          <button 
                            className="course-btn-premium" 
                            onClick={() => {
                              setSelectedCourse(course);
                              setEnrollSuccess('');
                              setEnrollError('');
                            }}
                            style={{ flex: 1, padding: '8px 12px', fontSize: '12px', justifyContent: 'center', backgroundColor: '#3b52e2' }}
                          >
                            Quick Inquiry
                          </button>
                        </div>

                        <button
                          onClick={() => {
                            setVideoUrl(course.demoVideoUrl || "https://www.youtube.com/embed/qiQCdfCdUZ0");
                            setShowVideoModal(true);
                          }}
                          style={{
                            background: 'rgba(59, 82, 226, 0.08)',
                            border: '1px solid rgba(59, 82, 226, 0.2)',
                            color: '#3b52e2',
                            padding: '8px 12px',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '12px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            transition: 'all 0.2s',
                            width: '100%',
                            fontWeight: '600'
                          }}
                        >
                          <Play size={12} fill="#3b52e2" /> Watch Demo Video
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Syllabus & Inquiry Modal */}
      {selectedCourse && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(5, 7, 20, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1002,
          padding: '20px'
        }}>
          <div className="glass-panel animate-fade-in-up" style={{
            width: '100%',
            maxWidth: '750px',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '35px',
            position: 'relative',
            backgroundColor: 'var(--bg-secondary)',
            borderColor: 'var(--border-active)'
          }}>
            <button 
              onClick={() => setSelectedCourse(null)} 
              style={{ position: 'absolute', right: '25px', top: '25px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>

            <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {selectedCourse.category} Curriculum
            </span>
            <h2 style={{ fontSize: '28px', marginTop: '5px', marginBottom: '15px' }}>{selectedCourse.title}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '25px' }}>{selectedCourse.description}</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', flexWrap: 'wrap' }}>
              {/* Syllabus Layout */}
              <div>
                <h3 style={{ fontSize: '16px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '12px' }}>Course Syllabus</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Week 1:</span>
                    <span>Architecture Foundations & Physical Device Topology Layouts</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Week 2:</span>
                    <span>Deep Dive Protocol Implementations, Policies, & Active Racks configuration</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Week 3:</span>
                    <span>High-Availability Engineering, Load Balancing Methods, or Database schemas</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>Week 4:</span>
                    <span>Production Migration Projects, Live Packet Diagnostics, & Mock Technical panels</span>
                  </div>
                </div>

                <div style={{ marginTop: '20px', display: 'flex', gap: '15px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Clock size={16} style={{ color: 'var(--primary)' }} />
                    <span>Duration: {selectedCourse.duration}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <BookOpen size={16} style={{ color: 'var(--primary)' }} />
                    <span>Method: Hands-on Physical Lab</span>
                  </div>
                </div>
              </div>

              {/* Inquiry form */}
              <div className="glass-panel" style={{ padding: '20px', backgroundColor: 'rgba(0,0,0,0.15)' }}>
                <h3 style={{ fontSize: '15px', marginBottom: '15px', textAlign: 'center' }}>Inquire / Enroll Now</h3>
                {enrollSuccess ? (
                  <div style={{ textAlign: 'center', padding: '15px 0' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyCenter: 'center', margin: '0 auto 10px', color: 'var(--success)' }}>
                      <Check size={20} style={{ margin: '0 auto' }} />
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--success)' }}>{enrollSuccess}</p>
                  </div>
                ) : (
                  <form onSubmit={handleEnrollSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      value={enrollForm.name}
                      onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                      required
                      style={{ width: '100%', padding: '8px 12px', fontSize: '13px', borderRadius: '4px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      value={enrollForm.email}
                      onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                      required
                      style={{ width: '100%', padding: '8px 12px', fontSize: '13px', borderRadius: '4px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone (optional)" 
                      value={enrollForm.phone}
                      onChange={(e) => setEnrollForm({ ...enrollForm, phone: e.target.value })}
                      style={{ width: '100%', padding: '8px 12px', fontSize: '13px', borderRadius: '4px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)', outline: 'none' }}
                    />
                    {enrollError && <p style={{ fontSize: '11px', color: '#ef4444' }}>{enrollError}</p>}
                    <button 
                      type="submit" 
                      disabled={submitting}
                      className="hero-btn" 
                      style={{ padding: '10px', width: '100%', fontSize: '13px', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                    >
                      {submitting ? 'Submitting...' : 'Submit Inquiry'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal Overlay */}
      {showVideoModal && videoUrl && (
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
                src={videoUrl} 
                title="Class Demo Video"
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

export default Courses;
