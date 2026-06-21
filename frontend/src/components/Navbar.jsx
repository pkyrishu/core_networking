import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronRight, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileExpandedItem, setMobileExpandedItem] = useState(null);
  const [mobileSubExpandedItem, setMobileSubExpandedItem] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchOpen(false);
      setIsOpen(false);
    }
  };

  const courseDropdownData = [
    {
      category: 'R & S / Enterprise',
      courses: ['Advance Routing', 'Switching', 'Security Enterprise']
    },
    {
      category: 'Security',
      courses: ['PaloAlto', 'FortiGate', 'ASA', 'CEH', 'SDWAN']
    },
    {
      category: 'MultiVendor',
      courses: ['BIG-IP F5 LTM', 'BIG-IP F5 GTM', 'BIG-IP F5 ASM', 'WireShark', 'MVIP']
    },
    {
      category: 'Web-Development',
      courses: ['HTML/CSS/Java-Script', 'PHP', 'MySQL', 'Node.JS', 'MongoDB', 'PDO']
    },
    {
      category: 'Automation',
      courses: ['Devnet 200-901']
    },
    {
      category: 'DC',
      courses: ['ACI 300-620']
    }
  ];

  const handleCourseClick = (courseTitle) => {
    navigate(`/courses?course=${encodeURIComponent(courseTitle)}`);
    setIsOpen(false);
    setMobileExpandedItem(null);
    setMobileSubExpandedItem(null);
  };

  const handleCategoryClick = (categoryName, e) => {
    e.stopPropagation();
    navigate(`/courses?category=${encodeURIComponent(categoryName)}`);
    setIsOpen(false);
  };

  const toggleMobileItem = (idx, e) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileExpandedItem(mobileExpandedItem === idx ? null : idx);
  };

  const toggleMobileSubItem = (subIdx, e) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileSubExpandedItem(mobileSubExpandedItem === subIdx ? null : subIdx);
  };

  return (
    <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <NavLink to="/" className="logo" onClick={() => setIsOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div className="logo-icon-wrapper" style={{ background: 'transparent', padding: 0 }}>
            {/* Modern premium networking node icon */}
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
              <rect width="36" height="36" rx="8" fill="url(#logoGrad)" />
              {/* Outer circle */}
              <circle cx="18" cy="18" r="9" stroke="var(--primary)" strokeWidth="2" strokeOpacity="0.85" />
              {/* Crossed lines */}
              <line x1="18" y1="9" x2="18" y2="27" stroke="var(--primary)" strokeWidth="1.5" />
              <line x1="9" y1="18" x2="27" y2="18" stroke="var(--primary)" strokeWidth="1.5" />
              {/* Active colored node dots */}
              <circle cx="18" cy="18" r="4.5" fill="var(--accent)" />
              <circle cx="18" cy="9" r="2.5" fill="var(--primary)" />
              <circle cx="18" cy="27" r="2.5" fill="var(--primary)" />
              <circle cx="9" cy="18" r="2.5" fill="var(--primary)" />
              <circle cx="27" cy="18" r="2.5" fill="var(--primary)" />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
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
        </NavLink>

        {/* Navigation Menu */}
        <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>Home</NavLink>
          </li>
          
          <li className="nav-item">
            <NavLink to="/explore" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>Explore Paths</NavLink>
          </li>
          
          {/* Courses Dropdown */}
          <li className={`nav-item has-dropdown ${mobileExpandedItem === 'courses' ? 'mobile-expanded' : ''}`}>
            <span className="nav-link" onClick={(e) => toggleMobileItem('courses', e)}>
              Courses <ChevronRight size={14} className="dropdown-arrow-icon" style={{ transform: 'rotate(90deg)', marginLeft: '4px' }} />
            </span>
            <ul className="dropdown-menu">
              {courseDropdownData.map((cat, idx) => (
                <li key={idx} className={`dropdown-item ${mobileSubExpandedItem === idx ? 'mobile-expanded' : ''}`}>
                  <span className="dropdown-link" onClick={(e) => {
                    if (window.innerWidth <= 1024) {
                      toggleMobileSubItem(idx, e);
                    } else {
                      handleCategoryClick(cat.category, e);
                    }
                  }}>
                    {cat.category}
                    <ChevronRight size={14} />
                  </span>
                  <ul className="submenu-list">
                    {cat.courses.map((course, cIdx) => (
                      <li key={cIdx}>
                        <span className="submenu-link" style={{ cursor: 'pointer' }} onClick={() => handleCourseClick(course)}>
                          {course}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </li>

          <li className="nav-item">
            <NavLink to="/rack-rental" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>Rack Rental</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/blog" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>Blog</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/victory" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>Our Victory</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/certificate" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>E Certificate</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>Contact</NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setIsOpen(false)}>
              {user ? 'Dashboard' : 'App Login'}
            </NavLink>
          </li>
        </ul>

        {/* Right actions (search & mobile toggle in simple clean space) */}
        <div className="nav-actions" style={{ gap: '15px' }}>
          <button className="search-trigger" onClick={() => setSearchOpen(!searchOpen)} style={{ padding: '5px' }}>
            <Search size={20} />
          </button>
          
          <button className="mobile-nav-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Floating search bar overlay */}
      {searchOpen && (
        <div className="search-overlay" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          backgroundColor: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-light)',
          padding: '15px 0',
          boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
          zIndex: 99
        }}>
          <div className="container">
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                placeholder="Search courses (e.g. F5, PaloAlto, Routing)..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  flexGrow: 1,
                  padding: '10px 15px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-tertiary)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--text-primary)',
                  outline: 'none'
                }}
                autoFocus
              />
              <button type="submit" className="hero-btn" style={{ padding: '10px 25px', borderRadius: 'var(--radius-sm)' }}>Search</button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
