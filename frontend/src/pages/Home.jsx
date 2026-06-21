import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ShieldAlert, Cpu, BookOpen, Layers, Users, TrendingUp, CheckCircle, ArrowRight, Settings, Lightbulb, Lock, Monitor, Globe, User, Server, Play, Terminal, ChevronRight, Check } from 'lucide-react';
import CareerFlowChart from '../components/CareerFlowChart';

const Home = () => {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const navigate = useNavigate();
  
  // Interactive Console Simulator States
  const [consoleLogs, setConsoleLogs] = useState([
    'CNC SYSTEM TERMINAL v1.0.8',
    '==========================',
    'STATUS: Booting Cisco Virtual IOS...',
    'STATUS: Loading Palo Alto PCNSA signatures...',
    'STATUS: Synchronizing F5 pool status (4 virtual nodes)...',
    'STATUS: 24/7 Remote Practice Rack VPN initialized.',
    'STATUS: Console active. Ready for candidate action.'
  ]);

  const [typingCommand, setTypingCommand] = useState('');
  const [activeScenario, setActiveScenario] = useState('idle');
  const terminalEndRef = useRef(null);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleLogs]);

  const addLogWithDelay = (logsArray) => {
    logsArray.forEach((log, index) => {
      setTimeout(() => {
        setConsoleLogs((prev) => [...prev, log]);
      }, (index + 1) * 350);
    });
  };

  const runScenario = (type) => {
    if (activeScenario !== 'idle') return;
    setActiveScenario(type);
    
    let commandText = '';
    let simulationLogs = [];

    if (type === 'bgp') {
      commandText = 'bgp --init-sync --path-manipulate';
      simulationLogs = [
        '[BGP] Scanning Service Provider neighbors...',
        '[BGP] Neighbor 203.115.80.1 ESTABLISHED (AS 65001)',
        '[BGP] Importing SD-WAN network routes...',
        '[BGP] Adjusting Path attributes (MED=150, Local_Pref=300)',
        '[SUCCESS] BGP path manipulation complete. 142 routes synced.'
      ];
    } else if (type === 'firewall') {
      commandText = 'paloalto --ddos-defend --block-malicious';
      simulationLogs = [
        '[NGFW] Analyzing active WAN packets...',
        '[WARNING] Malicious UDP flood spike detected: 1.5 Gbps',
        '[NGFW] App-ID matches attack signatures. Enforcing policy...',
        '[NGFW] Threat IPs blacklisted successfully.',
        '[SUCCESS] WAN traffic stabilized. Firewall security: 100%'
      ];
    } else if (type === 'f5') {
      commandText = 'f5 --balance-pools --ssl-offload';
      simulationLogs = [
        '[F5] Loading Node Pool: F5_WEB_POOL (4 Active Servers)',
        '[F5] SSL Certificate offloaded successfully.',
        '[F5] Session cookie persistence activated.',
        '[F5] Traffic load-balanced using Least Connections algorithm.',
        '[SUCCESS] Web pool distribution fully stable.'
      ];
    }

    // Simulate typing
    let charIdx = 0;
    const typingTimer = setInterval(() => {
      setTypingCommand((prev) => prev + commandText[charIdx]);
      charIdx++;
      if (charIdx === commandText.length) {
        clearInterval(typingTimer);
        
        // Output prompt command, then logs
        setTimeout(() => {
          setConsoleLogs((prev) => [...prev, `candidate@cnc-terminal $ ${commandText}`]);
          setTypingCommand('');
          addLogWithDelay(simulationLogs);
          
          setTimeout(() => {
            setActiveScenario('idle');
          }, (simulationLogs.length + 1) * 350 + 500);
        }, 300);
      }
    }, 45);
  };

  const homeCourses = [
    {
      title: "F5-LTM",
      desc: "Learn How BIG-IP F5 Load Balancer Works and how These devices Generate traffic & Get A Change To learn Multiple Use-Cases",
      btnLabel: "Learn LTM",
      category: "MultiVendor"
    },
    {
      title: "F5-GTM",
      desc: "Global Traffic Manager / DNS Learn how DNS Queries are Propagated to Multiple DC & Multiple Zone's",
      btnLabel: "Learn GTM",
      category: "MultiVendor"
    },
    {
      title: "F5-ASM",
      desc: "Learn BIG-IP F5 ASM",
      btnLabel: "Enroll in ASM",
      category: "MultiVendor"
    },
    {
      title: "PaloAlto",
      desc: "Get PaloAlto Firewall Training with Industry Expert & Hands on Lab",
      btnLabel: "Enroll in PaloAlto",
      category: "Security"
    },
    {
      title: "FortiGate",
      desc: "Learn Fortigate Firewall with Working Professionals & Hands on Lab",
      btnLabel: "Enroll in Fortigate",
      category: "Security"
    },
    {
      title: "ASA",
      desc: "Learn ASA Firewall with Working Professionals & Hands on Lab",
      btnLabel: "Enroll in ASA",
      category: "Security"
    },
    {
      title: "Networking",
      desc: "Deep Dive Training in Networking with advanced Topics *BGP* *MPLS* *MPLSL2VPN* *MPLSL3VPN* *L2TPv3* *ATOM* *Segment Routing*",
      btnLabel: "Take Your First Step",
      category: "R & S / Enterprise"
    },
    {
      title: "Security",
      desc: "Learn Multiple Techonologies Including Ethical Hacking, Cyber Security, Security+ and Many More..",
      btnLabel: "Learn Security",
      category: "Security"
    },
    {
      title: "WireShark",
      desc: "Deep Packet Analysis and IPSEC Packet Encryption & Decryption in Live Network Using Encryption and Authentication Key",
      btnLabel: "Enroll In Wireshark",
      category: "MultiVendor"
    },
    {
      title: "SDWAN",
      desc: "Learn SDWAN Scratch To Expert with All Lab Access",
      btnLabel: "Get SDWAN Training",
      category: "Security"
    },
    {
      title: "Advance BGP/MPLS",
      desc: "Learn how Advance BGP & MPLS used In Service Provider Network & Path Manipulation Tricks",
      btnLabel: "Learn BGP/MPLS",
      category: "R & S / Enterprise"
    },
    {
      title: "CEH",
      desc: "Learn How Things works In Certified Ethical Hacking Course and Secret of Tricks used in Hacking",
      btnLabel: "Be A Certified Hacker",
      category: "Security"
    }
  ];

  // Helper to dynamically get screenshot-accurate icons and background text watermarks
  const getCourseMeta = (title, category) => {
    let icon = <Settings size={22} />;
    let watermark = "NET";

    if (title.toLowerCase().includes('f5')) {
      icon = <Settings size={22} />;
      watermark = "F5";
    } else if (title.toLowerCase().includes('paloalto') || title.toLowerCase().includes('fortigate') || title.toLowerCase().includes('asa')) {
      icon = <Settings size={22} />;
      watermark = "FW";
    } else if (category === 'R & S / Enterprise') {
      icon = <Lightbulb size={22} />;
      watermark = "CISCO";
    } else if (category === 'Web-Development') {
      icon = <Cpu size={22} />;
      watermark = "CODE";
    } else if (category === 'Automation') {
      icon = <Cpu size={22} />;
      watermark = "AUTO";
    } else if (category === 'DC') {
      icon = <Server size={22} />;
      watermark = "DC";
    } else if (title.toLowerCase().includes('wireshark')) {
      icon = <Monitor size={22} />;
      watermark = "SHARK";
    } else if (title.toLowerCase().includes('security') || title.toLowerCase().includes('ceh')) {
      icon = <Lock size={22} />;
      watermark = "SEC";
    }

    return { icon, watermark };
  };

  // Helper to dynamically render themed card header SVGs representing course topics
  const getCourseHeaderSVG = (title, category) => {
    const titleLower = title.toLowerCase();
    const categoryLower = category.toLowerCase();

    // 1. F5 / MultiVendor
    if (titleLower.includes('f5') || titleLower.includes('mvip')) {
      return (
        <svg width="100%" height="100%" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '100%' }}>
          <rect width="320" height="140" fill="url(#f5Grad)" />
          <defs>
            <linearGradient id="f5Grad" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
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
          <rect width="320" height="140" fill="url(#secGrad)" />
          <defs>
            <linearGradient id="secGrad" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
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
          <rect width="320" height="140" fill="url(#netGrad)" />
          <defs>
            <linearGradient id="netGrad" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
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
          <rect width="320" height="140" fill="url(#codeGrad)" />
          <defs>
            <linearGradient id="codeGrad" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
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
        <rect width="320" height="140" fill="url(#dcGrad)" />
        <defs>
          <linearGradient id="dcGrad" x1="0" y1="0" x2="320" y2="140" gradientUnits="userSpaceOnUse">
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

  return (
    <div className="home-page animate-fade-in">
      {/* Interactive Hero Console Section */}
      <section className="container">
        <div className="hero-console-container">
          {/* Left: Terminal Output */}
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots">
                <div className="terminal-dot close"></div>
                <div className="terminal-dot minimize"></div>
                <div className="terminal-dot expand"></div>
              </div>
              <div className="terminal-title">candidate@cnc-academy: ~</div>
              <Terminal size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
            <div className="terminal-body">
              {consoleLogs.map((log, idx) => (
                <div key={idx} style={{ marginBottom: '6px' }}>
                  {log.startsWith('candidate') ? (
                    <span style={{ color: 'var(--accent)' }}>{log}</span>
                  ) : (
                    <span>
                      <span className="terminal-prompt">&gt;</span> {log}
                    </span>
                  )}
                </div>
              ))}
              {typingCommand && (
                <div>
                  <span className="terminal-prompt">&gt;</span> candidate@cnc-terminal $ {typingCommand}
                  <span className="terminal-input-sim">_</span>
                </div>
              )}
              <div ref={terminalEndRef}></div>
            </div>
          </div>

          {/* Right: Interactive controls */}
          <div className="console-control-panel">
            <div style={{ textAlign: 'left' }}>
              <span className="section-tag" style={{ fontSize: '10px' }}>CNC Control Center</span>
              <h1 style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-primary)', marginTop: '5px', lineHeight: '1.2' }}>
                Interactive Physical Rack Labs
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '10px', lineHeight: '1.5' }}>
                Execute configurations directly on our premium networking racks. Click below to simulate console CLI triggers and view live responses.
              </p>
            </div>

            <div className="console-action-card">
              <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase' }}>Select Simulator Scenario</span>
              <div className="console-action-btn-group">
                <button 
                  className={`console-action-btn ${activeScenario === 'bgp' ? 'active' : ''}`}
                  onClick={() => runScenario('bgp')}
                  disabled={activeScenario !== 'idle'}
                >
                  <ChevronRight size={14} /> 1. Sync & Manipulate BGP Routing Paths
                </button>
                <button 
                  className={`console-action-btn ${activeScenario === 'firewall' ? 'active' : ''}`}
                  onClick={() => runScenario('firewall')}
                  disabled={activeScenario !== 'idle'}
                >
                  <ChevronRight size={14} /> 2. Defend Edge NGFW from DDoS attack
                </button>
                <button 
                  className={`console-action-btn ${activeScenario === 'f5' ? 'active' : ''}`}
                  onClick={() => runScenario('f5')}
                  disabled={activeScenario !== 'idle'}
                >
                  <ChevronRight size={14} /> 3. Load Balance Web Server VIP Pools
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <button className="hero-btn" onClick={() => navigate('/courses')} style={{ flexGrow: 1, justifyContent: 'center' }}>
                View Course Tracks
              </button>
              <button className="hero-btn" onClick={() => navigate('/rack-rental')} style={{ flexGrow: 1, justifyContent: 'center', backgroundColor: 'transparent', border: '1px solid var(--border-light)' }}>
                Rent Live Racks
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Live Status Bar */}
      <section style={{ position: 'relative', marginTop: '-20px' }}>
        <div className="container">
          <div className="live-status-bar">
            <div className="status-metric">
              <div className="status-dot online"></div>
              <div className="status-info">
                <h4>16 Online</h4>
                <p>Physical Racks</p>
              </div>
            </div>
            <div className="status-metric">
              <div className="status-dot active"></div>
              <div className="status-info">
                <h4>142 Active</h4>
                <p>Remote Sessions</p>
              </div>
            </div>
            <div className="status-metric">
              <div className="status-dot online"></div>
              <div className="status-info">
                <h4>100%</h4>
                <p>Guarantee Placement</p>
              </div>
            </div>
            <div className="status-metric">
              <div className="status-dot warning"></div>
              <div className="status-info">
                <h4>24/7 remote</h4>
                <p>Cisco Anyconnect</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section replaced with Interactive Career Flowchart */}
      <section className="section-padding" style={{ position: 'relative' }}>
        <div className="glow-spot" style={{ top: '10%', left: '5%' }}></div>
        <div className="container">
          <CareerFlowChart />
        </div>
      </section>

      {/* Course Cards Grid Section (Screenshots 4 & 5) */}
      <section className="section-padding section-light" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag" style={{ color: 'var(--accent)' }}>Our Top Courses</span>
            <h2 className="section-title">CNC Certified Lab Programs</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Master enterprise infrastructure with verified blueprints and extensive physical practice.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px', marginTop: '40px' }}>
            {homeCourses.map((course, idx) => {
              const { icon } = getCourseMeta(course.title, course.category);
              return (
                <div key={idx} className="course-card-premium" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '390px' }}>
                  {/* Top related topic card image header */}
                  <div style={{ width: '100%', height: '135px', position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
                    {getCourseHeaderSVG(course.title, course.category)}
                    {/* Floating course category icon badge */}
                    <div className="course-badge-icon" style={{ position: 'absolute', top: 0, right: '20px', zIndex: 10, borderRadius: '0 0 8px 8px' }}>
                      {icon}
                    </div>
                  </div>
                  
                  {/* Padded details container below the header image */}
                  <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ marginTop: '0', marginBottom: '8px', fontSize: '19px', color: 'var(--text-primary)', fontWeight: '700' }}>{course.title}</h3>
                      <p style={{ minHeight: '80px', display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{course.desc}</p>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
                      <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
                        <button 
                          className="course-btn-premium" 
                          onClick={() => navigate(`/course/${encodeURIComponent(course.title.replace(/\s+/g, '-').toLowerCase())}`)}
                          style={{ flex: 1, padding: '8px 12px', fontSize: '12px', justifyContent: 'center' }}
                        >
                          View Details
                        </button>
                        <button 
                          className="course-btn-premium" 
                          onClick={() => navigate(`/courses?course=${encodeURIComponent(course.title)}`)}
                          style={{ flex: 1, padding: '8px 12px', fontSize: '12px', justifyContent: 'center', backgroundColor: '#3b52e2' }}
                        >
                          Enroll Now
                        </button>
                      </div>
                      <button
                        onClick={() => {
                          setVideoUrl("https://www.youtube.com/embed/qiQCdfCdUZ0");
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
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
          <h2 className="section-title" style={{ maxWidth: '800px' }}>Ready to Elevate Your Networking Skills to the Cisco CCIE Level?</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '10px' }}>Join India's most intensive practical lab academy and jumpstart your career with verified certifications.</p>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button className="hero-btn" onClick={() => navigate('/courses')}>View Course Catalog</button>
            <button className="hero-btn" style={{ backgroundColor: 'transparent', border: '1px solid var(--border-light)', boxShadow: 'none' }} onClick={() => navigate('/contact')}>Speak to Counselor</button>
          </div>
        </div>
      </section>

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

export default Home;
