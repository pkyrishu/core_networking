import React, { useState } from 'react';
import { Network, Shield, Server, Award, CheckCircle, ArrowRight } from 'lucide-react';

const CareerFlowChart = () => {
  const steps = [
    {
      id: 'basic',
      title: 'Basic Networking',
      subtitle: 'CCNA & Routing Basics',
      icon: <Network size={24} />,
      badge: 'Step 1',
      description: 'Establish strong foundational knowledge. Learn IPv4/IPv6 subnetting, routing protocols (OSPF, EIGRP), switching VLANs, and standard security guidelines.',
      duration: '4-6 Weeks',
      averageSalary: '₹4.5 - 6 Lakhs / Year',
      keyTopics: ['IPv4 & IPv6 Subnetting', 'OSPF/EIGRP Dynamic Routing', 'VLANs & Trunking (802.1Q)', 'STP/RSTP & HSRP Redundancy'],
      labs: 'Cisco Virtual Labs (Packet Tracer, GNS3/EVE-NG)'
    },
    {
      id: 'security',
      title: 'Next-Gen Firewalls',
      subtitle: 'Palo Alto & FortiGate',
      icon: <Shield size={24} />,
      badge: 'Step 2',
      description: 'Move into infrastructure protection. Study App-ID, Content-ID, user-identity sync, SSL decryption profiles, and high-availability setups across industry-leading vendors.',
      duration: '6-8 Weeks',
      averageSalary: '₹7 - 10 Lakhs / Year',
      keyTopics: ['App-ID & Content-ID Rules', 'NAT/PAT Policies & Decryption', 'SSL VPN & GlobalProtect', 'HA Active/Passive Failover'],
      labs: 'Physical Palo Alto 3020 and FortiGate 60E Labs'
    },
    {
      id: 'loadbalancers',
      title: 'Application Delivery',
      subtitle: 'F5 LTM & GTM DNS',
      icon: <Server size={24} />,
      badge: 'Step 3',
      description: 'Master application delivery and global scaling. Learn traffic load balancing algorithms, SSL offloading profiles, HTTP header manipulation, and multi-datacenter DNS routing.',
      duration: '6 Weeks',
      averageSalary: '₹10 - 15 Lakhs / Year',
      keyTopics: ['F5 Node, Pool, and VIP Parameters', 'Client/Server SSL Profiles', 'iRules & Custom Traffic Policies', 'DNS Load Balancing & iQuery Sync'],
      labs: 'Dedicated F5 BIG-IP Virtual Edition Racks'
    },
    {
      id: 'placement',
      title: 'Job Placement / CCIE',
      subtitle: 'MVIP Certification',
      icon: <Award size={24} />,
      badge: 'Expert',
      description: 'Final polishing phase. Engage in production migration simulations, infrastructure troubleshooting audits, resume building, and mock technical reviews with corporate managers.',
      duration: '4-6 Weeks',
      averageSalary: '₹12 - 25 Lakhs / Year',
      keyTopics: ['Production Migration Playbooks', 'Real-world Troubleshooting Audits', 'Resume Refining & Interview Drills', '100% Guaranteed Placement Drives'],
      labs: 'Full CCIE Enterprise Infrastructure Racks'
    }
  ];

  const [activeStepId, setActiveStepId] = useState('basic');
  const activeStep = steps.find(s => s.id === activeStepId) || steps[0];

  return (
    <div className="glass-panel" style={{ padding: '40px 30px', marginTop: '30px', border: '1px solid var(--border-light)' }}>
      {/* Chart Headers */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="section-tag">Career Pathway Roadmap</span>
        <h3 style={{ fontSize: '24px', fontWeight: '800', color: 'white', marginTop: '5px' }}>CNC Career Flowchart</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '6px', maxWidth: '600px', marginX: 'auto' }}>
          Explore our structured progression track. Click on each milestone node below to see topics, lab details, and placement expectations.
        </p>
      </div>

      {/* SVG Connecting Line & Node Cards wrapper */}
      <div style={{ position: 'relative' }}>
        {/* Horizontal animated connector line for Desktop */}
        <div className="flow-svg-line">
          <svg width="100%" height="8" viewBox="0 0 1000 8" fill="none" preserveAspectRatio="none">
            {/* Background trace path */}
            <line x1="40" y1="4" x2="960" y2="4" className="flow-line-path" />
            {/* Moving dash path */}
            <line x1="40" y1="4" x2="960" y2="4" className="flow-line-fill" />
          </svg>
        </div>

        {/* Nodes Grid */}
        <div className="career-flow-container">
          {steps.map((step) => {
            const isActive = step.id === activeStepId;
            return (
              <div 
                key={step.id} 
                className={`flow-node-wrapper ${isActive ? 'active' : ''}`}
                onClick={() => setActiveStepId(step.id)}
              >
                <div className="flow-node-circle">
                  {step.icon}
                </div>
                <div className="flow-node-title">{step.title}</div>
                <div className="flow-node-subtitle">{step.subtitle}</div>
                <span style={{ 
                  fontSize: '10px', 
                  backgroundColor: isActive ? 'var(--accent)' : 'rgba(255, 255, 255, 0.08)',
                  color: isActive ? 'white' : 'var(--text-muted)',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  marginTop: '8px',
                  fontWeight: '600'
                }}>
                  {step.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Detail Panel (Compact & Beautiful) */}
      <div className="flow-node-detail-panel animate-fade-in" style={{ marginTop: '30px' }}>
        <div className="glow-spot" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)', opacity: 0.15 }}></div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px', position: 'relative', zIndex: 3, flexWrap: 'wrap' }}>
          {/* Left Details */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
              <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '700', textTransform: 'uppercase', border: '1px solid var(--accent)', padding: '2px 8px', borderRadius: '4px' }}>
                {activeStep.badge} Milestone
              </span>
              <h4 style={{ fontSize: '20px', fontWeight: '700', color: 'white' }}>{activeStep.title} Details</h4>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' }}>
              {activeStep.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div>
                <h5 style={{ fontSize: '12px', color: 'white', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Course Topics</h5>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '0', listStyle: 'none' }}>
                  {activeStep.keyTopics.map((topic, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 style={{ fontSize: '12px', color: 'white', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Hands-On Labs Available</h5>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.4' }}>
                  {activeStep.labs}
                </p>
                <div style={{ marginTop: '12px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Duration: </span>
                  <strong style={{ fontSize: '12px', color: 'white' }}>{activeStep.duration}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Right Metrics / Call to Action */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderLeft: '1px solid var(--border-light)', paddingLeft: '30px', textAlign: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Placement Salary Potential</span>
            <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--accent)', marginY: '10px', textShadow: '0 0 15px var(--accent-glow)' }}>
              {activeStep.averageSalary}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', maxWidth: '220px', lineHeight: '1.4', marginBottom: '20px' }}>
              Based on historical placement data for students completing this module.
            </p>

            <a 
              href="/contact" 
              className="hero-btn" 
              style={{ 
                padding: '10px 20px', 
                fontSize: '13px', 
                borderRadius: 'var(--radius-sm)', 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '6px', 
                textDecoration: 'none' 
              }}
            >
              Inquire This Module <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerFlowChart;
