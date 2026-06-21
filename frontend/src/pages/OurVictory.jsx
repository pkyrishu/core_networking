import React from 'react';
import { Award, Briefcase, Quote, Star, TrendingUp } from 'lucide-react';

const OurVictory = () => {
  const placements = [
    { name: "Siddharth Sharma", company: "Cisco Systems", package: "22 LPA", course: "MVIP & CCIE Enterprise", ccie: "CCIE #65881" },
    { name: "Priya Nair", company: "Fortinet", package: "18 LPA", course: "PaloAlto & FortiGate Security", ccie: "NSE 8 Certified" },
    { name: "Rohan Malhotra", company: "Orange Business Services", package: "15 LPA", course: "BIG-IP F5 LTM/GTM", ccie: "F5-CSE Certified" },
    { name: "Deepak Yadav", company: "Tata Communications", package: "12 LPA", course: "Advance Routing & Switching", ccie: "CCNP Enterprise" },
    { name: "Ananya Goel", company: "HCL Tech", package: "10.5 LPA", course: "SD-WAN Expert", ccie: "CCNP Security" }
  ];

  const placementTickerItems = [
    "Siddharth Sharma -> Cisco (22 LPA)",
    "Priya Nair -> Fortinet (18 LPA)",
    "Rohan Malhotra -> Orange (15 LPA)",
    "Deepak Yadav -> Tata Comm (12 LPA)",
    "Ananya Goel -> HCL Tech (10.5 LPA)",
    "Kunal Kapoor -> Accenture (14 LPA)",
    "Surbhi Mishra -> Wipro (11 LPA)",
    "Vikram Jeet -> Tech Mahindra (9.8 LPA)"
  ];

  const reviews = [
    {
      name: "Siddharth Sharma",
      role: "Network Infrastructure Specialist",
      company: "Cisco",
      text: "The MVIP program was a complete game-changer. Practicing on physical BIG-IP F5 boxes and routing nodes for 8 hours a day built extreme technical confidence. The placement team arranged 5 corporate rounds for me.",
      rating: 5,
      avatar: "SS"
    },
    {
      name: "Priya Nair",
      role: "Lead Security Consultant",
      company: "Fortinet",
      text: "CNC's firewall racks are fully updated. Connecting via AnyConnect at 2 AM to config High Availability on Palo Alto firewalls was amazing. Staff mock interviews helped me crack Fortinet technical rounds in one shot.",
      rating: 5,
      avatar: "PN"
    },
    {
      name: "Rohan Malhotra",
      role: "Senior Solutions Architect",
      company: "Orange Services",
      text: "F5 LTM and GTM training here is the most comprehensive in the country. From DNS query propagation to SSL offloading, everything is explained on actual appliances, not simple simulator overlays. Highly recommended!",
      rating: 5,
      avatar: "RM"
    }
  ];

  return (
    <div className="victory-page animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ right: '10%', top: '10%' }}></div>

      {/* Hero Strip */}
      <section className="section-padding" style={{ paddingBottom: '30px' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-tag">Student Success Records</span>
          <h1 className="section-title" style={{ fontSize: '48px', marginBottom: '20px' }}>Our Victory, Your Inspiration</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
            We measure our success by the placements and career transformations of our candidates. Check out our latest CCIE records and salary packages.
          </p>
        </div>
      </section>

      {/* Placement Ticker Marquee */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', borderY: '1px solid var(--border-light)', overflow: 'hidden', padding: '15px 0' }}>
        <div style={{ display: 'flex', width: '200%', animation: 'marquee 25s linear infinite' }}>
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '50%', gap: '40px', fontSize: '14px', fontWeight: '600', color: 'var(--accent)' }}>
            {placementTickerItems.map((item, idx) => (
              <span key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={14} />
                {item}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '50%', gap: '40px', fontSize: '14px', fontWeight: '600', color: 'var(--accent)' }}>
            {placementTickerItems.map((item, idx) => (
              <span key={`dup-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Briefcase size={14} />
                {item}
              </span>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* Placement Statistics Grid */}
      <section className="section-padding container">
        <h2 style={{ fontSize: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '10px', marginBottom: '30px' }}>Recent Placed Alumni</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
          {placements.map((p, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: '18px', color: 'white' }}>{p.name}</h3>
                  <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '600' }}>{p.ccie}</span>
                </div>
                <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--success)' }}>{p.package}</div>
              </div>
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <p style={{ marginBottom: '5px' }}><strong>Placed at:</strong> {p.company}</p>
                <p><strong>Course studied:</strong> {p.course}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni Testimonial Reviews */}
      <section className="section-padding" style={{ backgroundColor: 'rgba(255, 255, 255, 0.01)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Alumni Testimonials</span>
            <h2 className="section-title">In Their Own Words</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Read how actual candidates transformed their careers through CNC practical lab bootcamps.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px', marginTop: '40px' }}>
            {reviews.map((rev, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '30px', position: 'relative', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <Quote size={40} style={{ position: 'absolute', right: '30px', top: '30px', color: 'rgba(255,255,255,0.03)' }} />
                
                <div style={{ display: 'flex', gap: '5px' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--accent)" stroke="var(--accent)" />
                  ))}
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', italic: 'true', lineHeight: '1.6' }}>
                  "{rev.text}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderTop: '1px solid var(--border-light)', paddingTop: '15px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontWeight: 'bold' }}>
                    <span style={{ margin: '0 auto' }}>{rev.avatar}</span>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', color: 'white' }}>{rev.name}</h4>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.role} @ {rev.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurVictory;
