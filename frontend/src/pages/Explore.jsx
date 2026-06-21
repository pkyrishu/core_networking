import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, Layers, GitPullRequest, Search, Check, Play, ExternalLink, Calendar, ShieldCheck, Star } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const Explore = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('timeline'); // 'timeline' or 'matrix'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTimelineStep, setActiveTimelineStep] = useState(0);
  const [demoVideoUrl, setDemoVideoUrl] = useState('');
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/courses`);
        const data = await res.json();
        if (data.success) {
          setCourses(data.courses);
        }
      } catch (err) {
        console.error('Error fetching courses for explore page:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const categories = ['all', 'Enterprise', 'Security', 'MultiVendor', 'Web Development'];

  // Static timeline progression milestones
  const timelineMilestones = [
    {
      title: 'Phase 1: Basic Infrastructure',
      subtitle: 'Associate Certification Level',
      duration: '4-6 Weeks',
      targetCert: 'CCNA & Enterprise Core Basics',
      icon: <Layers size={18} />,
      description: 'The starting point for every networking career. Master foundational switching, standard static and dynamic routing, IPv4 subnetting, and basics of network device CLI configuration.',
      skillsAcquired: ['Subnetting & IP addressing', 'OSPF and static routing configuration', 'VLAN trunking and Layer 2 redundancy', 'Access Control Lists (ACLs)'],
      matchingKeywords: ['ccna', 'routing', 'switching', 'enterprise', 'networking']
    },
    {
      title: 'Phase 2: Next-Gen Infrastructure Security',
      subtitle: 'Specialist Security Level',
      duration: '6-8 Weeks',
      targetCert: 'Palo Alto PCNSA, FortiGate NSE4',
      icon: <ShieldCheck size={18} />,
      description: 'Move beyond routing into defensive infrastructure. Learn threat profiles, application identification (App-ID), user authentication synchronization, content security policies, and high-availability configuration.',
      skillsAcquired: ['NGFW firewall installation', 'App-ID & Content-ID traffic policies', 'SSL Decryption execution', 'GlobalProtect Remote VPNs'],
      matchingKeywords: ['security', 'paloalto', 'fortigate', 'asa', 'firewall', 'ceh']
    },
    {
      title: 'Phase 3: High-Availability & Delivery',
      subtitle: 'Professional Scaling Level',
      duration: '6 Weeks',
      targetCert: 'F5 BIG-IP LTM & GTM Spec',
      icon: <GitPullRequest size={18} />,
      description: 'Master high-volume enterprise traffic routing. Learn nodes, pools, and virtual servers (VIPs), local traffic management, global dns load balancing, cookie persistence, and traffic scripting rules (iRules).',
      skillsAcquired: ['F5 load balancing setup', 'Virtual Server (VIP) routing rules', 'DNS global path resolution', 'HTTP profile modifications'],
      matchingKeywords: ['f5', 'ltm', 'gtm', 'load', 'balancer']
    },
    {
      title: 'Phase 4: Expert Design & Placement',
      subtitle: 'MVIP / CCIE Enterprise Infrastructure',
      duration: '4-6 Weeks',
      targetCert: 'CNC MVIP Placement Program',
      icon: <Star size={18} />,
      description: 'Final polishing phase. Learn production migration playbooks, audit real network issues, execute high-availability backup solutions, and perform mock panels with industry experts to secure elite packages.',
      skillsAcquired: ['Production equipment migrations', 'Network infrastructure audits', 'Advanced SD-WAN configurations', 'Enterprise troubleshooting playbooks'],
      matchingKeywords: ['ccie', 'mvip', 'placement', 'ready']
    }
  ];

  // Helper to map courses to milestones
  const getCoursesForMilestone = (milestone) => {
    return courses.filter(course => {
      const titleLower = course.title.toLowerCase();
      const descLower = course.description.toLowerCase();
      const catLower = course.category.toLowerCase();
      
      return milestone.matchingKeywords.some(keyword => 
        titleLower.includes(keyword) || 
        descLower.includes(keyword) || 
        catLower.includes(keyword)
      );
    });
  };

  // Filter logic for matrix table
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  // Helper to dynamically match metrics for matrix comparison table
  const getCourseMetrics = (title) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('f5') || titleLower.includes('mvip')) {
      return {
        level: 'Expert',
        labsCount: '45+ Labs',
        hardware: 'F5 BIG-IP Virtual & Physical Nodes',
        remoteAccess: 'Yes, 24/7 Racks',
        difficulty: 'advanced',
        salaryRange: '₹12 - 25 LPA'
      };
    } else if (titleLower.includes('paloalto') || titleLower.includes('fortigate') || titleLower.includes('security') || titleLower.includes('asa')) {
      return {
        level: 'Specialist',
        labsCount: '35+ Labs',
        hardware: 'Palo Alto 3020, FortiGate 60E',
        remoteAccess: 'Yes, 24/7 Racks',
        difficulty: 'intermediate',
        salaryRange: '₹8 - 15 LPA'
      };
    } else if (titleLower.includes('ccna') || titleLower.includes('routing') || titleLower.includes('switching')) {
      return {
        level: 'Associate',
        labsCount: '25+ Labs',
        hardware: 'Cisco ISR 4331, Catalyst 3750',
        remoteAccess: 'Yes, 24/7 Racks',
        difficulty: 'basic',
        salaryRange: '₹4.5 - 7 LPA'
      };
    }
    return {
      level: 'Professional',
      labsCount: '30+ Labs',
      hardware: 'Target Simulator Sandbox',
      remoteAccess: 'Yes, 24/7 Racks',
      difficulty: 'intermediate',
      salaryRange: '₹6 - 12 LPA'
    };
  };

  const handleOpenDemoVideo = (url) => {
    setDemoVideoUrl(url);
    setShowVideoModal(true);
  };

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ left: '-10%', top: '20%', opacity: 0.15 }}></div>
      <div className="glow-spot" style={{ right: '-10%', bottom: '20%', opacity: 0.15 }}></div>

      {/* Header Title */}
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
        <span className="section-tag">Interactive Pathways Finder</span>
        <h2 className="section-title" style={{ fontSize: '36px', fontWeight: '800' }}>Explore Careers & Comparison Matrix</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '15px auto 0', fontSize: '15px' }}>
          Discover recommended progression tracks for high-end IT systems. Map your course milestones, or compare difficulty, physical hardware devices, and average salary brackets side-by-side.
        </p>
      </div>

      {/* Navigation Switcher Tabs */}
      <div className="explore-tabs">
        <button 
          className={`explore-tab-btn ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          <GitPullRequest size={16} /> Interactive Milestone Pathway
        </button>
        <button 
          className={`explore-tab-btn ${activeTab === 'matrix' ? 'active' : ''}`}
          onClick={() => setActiveTab('matrix')}
        >
          <Layers size={16} /> Course Matrix Comparison Table
        </button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '40vh', color: 'var(--text-secondary)' }}>
          <div className="spinner" style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', marginBottom: '20px' }}></div>
          <p>Analyzing course databases...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : (
        <>
          {/* TAB 1: INTERACTIVE TIMELINE PATH */}
          {activeTab === 'timeline' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              
              {/* Timeline Nodes (Left Column) */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="explore-timeline-container" style={{ display: 'flex', flexDirection: 'column' }}>
                  {timelineMilestones.map((milestone, idx) => {
                    const isActive = activeTimelineStep === idx;
                    return (
                      <div 
                        key={idx} 
                        className={`explore-timeline-item ${isActive ? 'active' : ''}`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setActiveTimelineStep(idx)}
                      >
                        <div className="explore-timeline-dot">
                          {milestone.icon}
                        </div>
                        <div className="explore-timeline-content" style={{ borderColor: isActive ? 'var(--primary)' : 'var(--border-light)' }}>
                          <span style={{ fontSize: '11px', color: isActive ? 'var(--primary)' : 'var(--accent)', fontWeight: '700', textTransform: 'uppercase' }}>
                            {milestone.subtitle}
                          </span>
                          <h4 style={{ fontSize: '18px', color: 'var(--text-primary)', marginTop: '6px', marginBottom: '10px' }}>{milestone.title}</h4>
                          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                            {milestone.description.substring(0, 120)}...
                          </p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                            <span><strong>Target:</strong> {milestone.targetCert}</span>
                            <span><strong>Duration:</strong> {milestone.duration}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Milestone Details & Course Links (Right Column) */}
              <aside className="glass-panel" style={{ padding: '30px', border: '1px solid var(--border-active)', position: 'sticky', top: '100px' }}>
                <span className="section-tag" style={{ fontSize: '10px' }}>Active Phase Details</span>
                <h3 style={{ fontSize: '22px', color: 'var(--text-primary)', marginTop: '5px', marginBottom: '15px' }}>
                  {timelineMilestones[activeTimelineStep].title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: '25px' }}>
                  {timelineMilestones[activeTimelineStep].description}
                </p>

                {/* Skills Acquired */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ fontSize: '12px', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>Skills You Acquire</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {timelineMilestones[activeTimelineStep].skillsAcquired.map((skill, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--accent-glow)', border: '1px solid var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Check size={10} style={{ color: 'var(--accent)' }} />
                        </div>
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Matching Courses inside Catalog */}
                <div>
                  <h4 style={{ fontSize: '12px', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                    Matching Catalog Courses ({getCoursesForMilestone(timelineMilestones[activeTimelineStep]).length})
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {getCoursesForMilestone(timelineMilestones[activeTimelineStep]).map((course) => (
                      <div 
                        key={course._id} 
                        style={{ 
                          padding: '12px 15px', 
                          border: '1px solid var(--border-light)', 
                          borderRadius: 'var(--radius-sm)', 
                          backgroundColor: 'rgba(255, 255, 255, 0.01)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '15px'
                        }}
                      >
                        <div style={{ flexGrow: 1 }}>
                          <h5 style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '600' }}>{course.title}</h5>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{course.duration} training</span>
                        </div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          {course.demoVideoUrl && (
                            <button 
                              onClick={() => handleOpenDemoVideo(course.demoVideoUrl)}
                              style={{ padding: '6px', background: 'none', border: '1px solid var(--border-light)', borderRadius: '4px', color: 'var(--accent)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                              title="Watch Class Demo"
                            >
                              <Play size={12} />
                            </button>
                          )}
                          <Link 
                            to={`/course/${course._id}`} 
                            style={{ padding: '6px', border: '1px solid var(--border-light)', borderRadius: '4px', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            title="View Syllabus Layout"
                          >
                            <ExternalLink size={12} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* TAB 2: COURSE MATRIX COMPARISON TABLE */}
          {activeTab === 'matrix' && (
            <div>
              {/* Table search & category filters */}
              <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '30px', border: '1px solid var(--border-light)' }}>
                {/* Search Bar */}
                <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                  <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    placeholder="Search comparison courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px 10px 38px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-light)',
                      color: 'var(--text-primary)',
                      fontSize: '13px',
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Category Filters */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {categories.map((cat) => (
                    <button 
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      style={{
                        padding: '8px 14px',
                        fontSize: '12px',
                        fontWeight: '600',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        border: '1px solid',
                        borderColor: selectedCategory === cat ? 'var(--primary)' : 'var(--border-light)',
                        backgroundColor: selectedCategory === cat ? 'var(--primary)' : 'transparent',
                        color: selectedCategory === cat ? 'white' : 'var(--text-secondary)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {cat === 'all' ? 'All Tracks' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comparison Matrix Table */}
              <div className="explore-matrix-wrapper">
                {filteredCourses.length > 0 ? (
                  <table className="explore-matrix-table">
                    <thead>
                      <tr>
                        <th>Course & Category</th>
                        <th>Level</th>
                        <th>Complexity</th>
                        <th>Lab Exercises</th>
                        <th>Topology Hardware Device Racks</th>
                        <th>Remote Access</th>
                        <th>Placement Package Bracket</th>
                        <th style={{ textAlign: 'center' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCourses.map((course) => {
                        const metrics = getCourseMetrics(course.title);
                        return (
                          <tr key={course._id}>
                            <td>
                              <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{course.title}</div>
                              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{course.category}</div>
                            </td>
                            <td>
                              <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: '500' }}>
                                {metrics.level}
                              </span>
                            </td>
                            <td>
                              <span className={`explore-difficulty ${metrics.difficulty}`}>
                                {metrics.difficulty}
                              </span>
                            </td>
                            <td>{metrics.labsCount}</td>
                            <td style={{ fontSize: '13px', maxWidth: '180px', lineHeight: '1.4' }}>{metrics.hardware}</td>
                            <td>
                              <span style={{ color: 'var(--success)', fontWeight: '600' }}>{metrics.remoteAccess}</span>
                            </td>
                            <td>
                              <strong style={{ color: 'var(--accent)', fontSize: '15px' }}>{metrics.salaryRange}</strong>
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                {course.demoVideoUrl && (
                                  <button 
                                    className="btn-syllabus" 
                                    onClick={() => handleOpenDemoVideo(course.demoVideoUrl)}
                                    style={{ padding: '6px 12px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                  >
                                    <Play size={10} /> Demo
                                  </button>
                                )}
                                <Link 
                                  to={`/course/${course._id}`} 
                                  className="hero-btn" 
                                  style={{ padding: '6px 12px', fontSize: '11px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                >
                                  Syllabus <ExternalLink size={10} />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No courses match your active search filters. Please adjust criteria.
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* Video Modal Overlay */}
      {showVideoModal && demoVideoUrl && (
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
                src={demoVideoUrl} 
                title="Course Class Demo"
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

export default Explore;
