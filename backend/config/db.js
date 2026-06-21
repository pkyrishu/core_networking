const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// Seed data directories
const DATA_DIR = path.join(__dirname, '../data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

let isMongoConnected = false;

// Mock database helper class
class MockModel {
  constructor(filename, defaultData = []) {
    this.filePath = path.join(DATA_DIR, `${filename}.json`);
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2));
    } else {
      // Self-healing check: Rebuild file if structure is outdated
      try {
        const current = JSON.parse(fs.readFileSync(this.filePath, 'utf8'));
        if (filename === 'courses' && current.length > 0 && !current[0].demoVideoUrl) {
          console.log("Upgrading courses database file to add video and syllabus structures...");
          fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2));
        }
      } catch (e) {
        fs.writeFileSync(this.filePath, JSON.stringify(defaultData, null, 2));
      }
    }
  }

  read() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  }

  write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  async find(filter = {}) {
    let items = this.read();
    return items.filter(item => {
      for (let key in filter) {
        if (item[key] !== filter[key]) return false;
      }
      return true;
    });
  }

  async findOne(filter = {}) {
    const items = this.read();
    return items.find(item => {
      for (let key in filter) {
        if (item[key] !== filter[key]) return false;
      }
      return true;
    }) || null;
  }

  async findById(id) {
    const items = this.read();
    return items.find(item => item._id === id || item.id === id) || null;
  }

  async create(doc) {
    const items = this.read();
    const newDoc = {
      _id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
      ...doc
    };
    items.push(newDoc);
    this.write(items);
    return newDoc;
  }

  async findByIdAndUpdate(id, update, options = { new: true }) {
    const items = this.read();
    const idx = items.findIndex(item => item._id === id || item.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...update, updatedAt: new Date().toISOString() };
    this.write(items);
    return items[idx];
  }
}

// Seed Data
const DEFAULT_COURSES = [
  // MultiVendor
  { 
    title: "BIG-IP F5 LTM", 
    category: "MultiVendor", 
    price: 299, 
    duration: "6 Weeks", 
    description: "Learn How BIG-IP F5 Load Balancer Works, how these devices generate traffic, and get a chance to learn multiple use-cases.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic IP Routing & TCP/IP Concepts", "Understanding of HTTP/HTTPS"],
    detailedSyllabus: [
      "Week 1: BIG-IP LTM Setup, Licenses, and Dashboard Overview",
      "Week 2: Node, Pool, and Virtual Server Configuration Parameters",
      "Week 3: SSL Offloading, Client & Server SSL Profiles",
      "Week 4: SNAT, Persistence profiles, and Cookie Insert mechanisms",
      "Week 5: Traffic Control using iRules, Policies, and Health Monitors",
      "Week 6: High Availability (HA) Sync-Failover Group Construction"
    ]
  },
  { 
    title: "BIG-IP F5 GTM", 
    category: "MultiVendor", 
    price: 299, 
    duration: "4 Weeks", 
    description: "Global Traffic Manager / DNS. Learn how DNS queries are propagated to multiple DCs and multiple zones.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["F5 BIG-IP LTM Fundamentals", "Basic DNS Server Operations"],
    detailedSyllabus: [
      "Week 1: GTM/DNS Architecture, Listeners, and Zones",
      "Week 2: WideIPs, Pools, and DNS Load Balancing Methods",
      "Week 3: Syncing F5 LTM and GTM using iQuery",
      "Week 4: Global Availability Configurations & Disaster Recovery Testing"
    ]
  },
  { 
    title: "BIG-IP F5 ASM", 
    category: "MultiVendor", 
    price: 349, 
    duration: "5 Weeks", 
    description: "Deep dive into application security manager (ASM) firewall for protecting web apps.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["F5 LTM Configuration Experience"],
    detailedSyllabus: [
      "Week 1: WAF Overview, Policy Builder, and Security Profiles",
      "Week 2: Protecting against OWASP Top 10 Vulnerabilities",
      "Week 3: Custom Signatures, Brute Force & Parameter Tampering protection",
      "Week 4: Real-time traffic audits and violations analysis",
      "Week 5: SSL Intercept & High Availability WAF Deployments"
    ]
  },
  { 
    title: "WireShark", 
    category: "MultiVendor", 
    price: 149, 
    duration: "3 Weeks", 
    description: "Deep packet analysis and IPSec packet encryption/decryption in live network using encryption and authentication keys.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Understanding of OSI Model layers"],
    detailedSyllabus: [
      "Week 1: Packet Capture Setup, Display Filters, and Color Rules",
      "Week 2: Protocol Analysis: TCP handshakes, resets, and retransmissions",
      "Week 3: Decrypting SSL/TLS & IPSec packet structures dynamically"
    ]
  },
  { 
    title: "MVIP", 
    category: "MultiVendor", 
    price: 999, 
    duration: "12 Weeks", 
    description: "100% Job Guarantee course MVIP. Real devices training, rack access, and job placement assistance.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["CCNA or Equivalent Basic Routing Knowledge"],
    detailedSyllabus: [
      "Week 1-3: Advanced Routing (BGP, MPLS, OSPF)",
      "Week 4-6: Next-Gen Security Firewalls (Palo Alto, FortiGate)",
      "Week 7-9: Application Delivery (F5 LTM/GTM)",
      "Week 10-12: Production Migration Projects & Mock Technical Interviews"
    ]
  },
  
  // Security
  { 
    title: "PaloAlto", 
    category: "Security", 
    price: 399, 
    duration: "6 Weeks", 
    description: "Get PaloAlto Firewall Training with industry experts and 24/7 hands-on lab access.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic Security Concepts & ACLs"],
    detailedSyllabus: [
      "Week 1: Architecture, Interfaces, Security Zones, and Virtual Routers",
      "Week 2: Security Policies, NAT Policies, and Policy App-ID Rules",
      "Week 3: Content-ID: Antivirus, Anti-spyware, and URL Filtering Profiles",
      "Week 4: User-ID Integration with Active Directory Services",
      "Week 5: SSL Decryption, GlobalProtect SSL VPN Setup",
      "Week 6: High Availability (Active/Passive) and Policy Syncing"
    ]
  },
  { 
    title: "FortiGate", 
    category: "Security", 
    price: 349, 
    duration: "5 Weeks", 
    description: "Learn Fortigate Firewall with working professionals and hands-on lab practices.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["TCP/IP fundamentals"],
    detailedSyllabus: [
      "Week 1: FortiOS Administration, Policy Configurations, and SD-WAN basics",
      "Week 2: UTM profiles: Antivirus, IPS, URL filtering, Application control",
      "Week 3: IPsec VPN tunnels site-to-site & dial-up configurations",
      "Week 4: FortiGate VDOMs, Routing protocols integration",
      "Week 5: Troubleshooting packet flows, HA configuration"
    ]
  },
  { 
    title: "ASA", 
    category: "Security", 
    price: 249, 
    duration: "4 Weeks", 
    description: "Learn Cisco Adaptive Security Appliance (ASA) Firewall from scratch.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["CCNA level networking"],
    detailedSyllabus: [
      "Week 1: ASA Security levels, basic interfaces, routing setup",
      "Week 2: ASA access lists, Object Groups, and NAT configurations",
      "Week 3: Site-to-Site IPsec VPN & SSL Clientless VPN on ASA",
      "Week 4: High Availability Active/Standby, ASA CLI troubleshooting"
    ]
  },
  { 
    title: "CEH", 
    category: "Security", 
    price: 449, 
    duration: "8 Weeks", 
    description: "Certified Ethical Hacking. Learn how things work in security hacking and explore practical hacking tricks.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic Linux commands knowledge"],
    detailedSyllabus: [
      "Week 1: Ethical Hacking phases, Footprinting, and Reconnaissance",
      "Week 2: Network Scanning, Port Scans, and Vulnerability Assessments",
      "Week 3: System Hacking, Privilege Escalation, Password Cracking",
      "Week 4: Malware threats, Trojans, System backdoors",
      "Week 5: Sniffing, MAC flooding, DNS spoofing techniques",
      "Week 6: Social Engineering, Phishing, and session hijacking",
      "Week 7: SQL Injection attacks, Web Server exploits",
      "Week 8: Wireless Network Hacking, Cryptography fundamentals"
    ]
  },
  { 
    title: "SDWAN", 
    category: "Security", 
    price: 399, 
    duration: "6 Weeks", 
    description: "Learn SD-WAN from scratch to expert level with 24/7 laboratory access.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["CCNP Core Routing or equivalent"],
    detailedSyllabus: [
      "Week 1: Cisco Viptela SD-WAN Architecture (vManage, vSmart, vBond, vEdge)",
      "Week 2: Controllers deployment, onboarding Edge devices",
      "Week 3: Underlay & Overlay network configurations, OMP protocol",
      "Week 4: Control Policies, Traffic Engineering, Data Policies",
      "Week 5: Direct Internet Access (DIA), Application Aware Routing",
      "Week 6: Troubleshooting SD-WAN tunnel stability, templates deploy"
    ]
  },

  // R & S / Enterprise
  { 
    title: "Advance Routing", 
    category: "R & S / Enterprise", 
    price: 299, 
    duration: "6 Weeks", 
    description: "Deep dive training in Enterprise routing including BGP, MPLS, and OSPF.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic CCNA routing"],
    detailedSyllabus: [
      "Week 1: OSPF multi-area, LSA types, and stub zones",
      "Week 2: BGP neighbor states, path attributes (LocalPref, MED, AS-Path)",
      "Week 3: BGP route reflectors, confederations, and path selection rules",
      "Week 4: MPLS architecture, LDP label distribution, VRFs",
      "Week 5: MPLS Layer 3 VPNs deployment & service provider designs",
      "Week 6: Segment Routing fundamentals & IPv6 routing layouts"
    ]
  },
  { 
    title: "Switching", 
    category: "R & S / Enterprise", 
    price: 199, 
    duration: "4 Weeks", 
    description: "Master campus switching technologies, VLANs, STP, and EtherChannels.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic CCNA"],
    detailedSyllabus: [
      "Week 1: VLANs, trunking dot1q, VTP configurations",
      "Week 2: Spanning Tree Protocol (STP), Rapid-STP, MSTP setups",
      "Week 3: EtherChannels (LACP, PAGP), High-Availability HSRP & VRRP",
      "Week 4: Port security, DHCP snooping, Dynamic ARP Inspection"
    ]
  },
  { 
    title: "Security Enterprise", 
    category: "R & S / Enterprise", 
    price: 249, 
    duration: "4 Weeks", 
    description: "Enterprise infrastructure protection and access control lists.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["CCNA Core"],
    detailedSyllabus: [
      "Week 1: Standard & Extended Access Control Lists (ACLs)",
      "Week 2: Device hardening, AAA configurations (RADIUS, TACACS+)",
      "Week 3: Control Plane Policing (CoPP), SNMPv3 securing",
      "Week 4: Dynamic VPN structures, 802.1X dot1x authentication"
    ]
  },

  // Web Development
  { 
    title: "HTML/CSS/Java-Script", 
    category: "Web-Development", 
    price: 149, 
    duration: "4 Weeks", 
    description: "Start your programming journey with front-end foundations.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic computer operation"],
    detailedSyllabus: [
      "Week 1: HTML5 tags, Semantic tags, Form components",
      "Week 2: CSS Flexbox, Grid, custom styling responsive models",
      "Week 3: JS basics: variables, functions, scopes, DOM queries",
      "Week 4: Event handling, API fetch requests, async operations"
    ]
  },
  { 
    title: "PHP", 
    category: "Web-Development", 
    price: 199, 
    duration: "5 Weeks", 
    description: "Backend development with PHP.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["HTML/CSS/JS knowledge"],
    detailedSyllabus: [
      "Week 1: PHP syntax, conditions, arrays, variables",
      "Week 2: Form validation, sessions, cookies, request routing",
      "Week 3: Database query interfaces, file operations in PHP",
      "Week 4: Object Oriented Programming (OOP) in PHP",
      "Week 5: REST API construction, Composer packages management"
    ]
  },
  { 
    title: "MySQL", 
    category: "Web-Development", 
    price: 149, 
    duration: "3 Weeks", 
    description: "Database design and querying.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic understanding of files structure"],
    detailedSyllabus: [
      "Week 1: SQL queries (SELECT, INSERT, UPDATE, DELETE), conditions",
      "Week 2: Database normalization, primary/foreign keys, JOINS",
      "Week 3: Stored procedures, triggers, performance indexing"
    ]
  },
  { 
    title: "Node.JS", 
    category: "Web-Development", 
    price: 249, 
    duration: "6 Weeks", 
    description: "Event-driven Javascript server programming.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Intermediate JavaScript"],
    detailedSyllabus: [
      "Week 1: Node runtime environment, Event Loop, CommonJS modules",
      "Week 2: Express server setup, REST API route handlers",
      "Week 3: Middleware construction, JSON payloads, CORS rules",
      "Week 4: DB integration (Mongoose, SQLite), model structures",
      "Week 5: User auth, JWT token signing, bcrypt passwords hashing",
      "Week 6: Socket.io real-time communication, server deployment"
    ]
  },
  { 
    title: "MongoDB", 
    category: "Web-Development", 
    price: 199, 
    duration: "4 Weeks", 
    description: "NoSQL database management.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Basic Javascript"],
    detailedSyllabus: [
      "Week 1: NoSQL vs SQL, Document structure, MongoDB Atlas cloud setup",
      "Week 2: CRUD operations (find, update, delete filters)",
      "Week 3: Mongoose schemas, Validation structures, DB relationships",
      "Week 4: Aggregation pipelines, indexes for scaling lookups"
    ]
  },
  { 
    title: "PDO", 
    category: "Web-Development", 
    price: 129, 
    duration: "2 Weeks", 
    description: "PHP Data Objects database connection interface.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["PHP & SQL foundations"],
    detailedSyllabus: [
      "Week 1: Establishing DB connection safely, connection options",
      "Week 2: Prepared Statements, SQL Injection protection, CRUD binds"
    ]
  },

  // Automation
  { 
    title: "Devnet 200-901", 
    category: "Automation", 
    price: 399, 
    duration: "6 Weeks", 
    description: "Cisco DevNet Associate. Learn network programmability, APIs, and python network automation.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["Cisco CCNA Core routing knowledge"],
    detailedSyllabus: [
      "Week 1: Python programming foundation, data types, requests library",
      "Week 2: REST APIs, JSON/XML parsing, Postman tool testing",
      "Week 3: Network Automation protocols: NETCONF, RESTCONF, YANG models",
      "Week 4: Automating Cisco IOS-XE devices using Netmiko & Napalm",
      "Week 5: Ansible network automation playbooks deployment",
      "Week 6: Cisco DevNet Sandbox tests, CI/CD pipelines in networking"
    ]
  },

  // DC
  { 
    title: "ACI 300-620", 
    category: "DC", 
    price: 499, 
    duration: "8 Weeks", 
    description: "Cisco Application Centric Infrastructure (ACI). Learn software-defined networking for data centers.",
    demoVideoUrl: "https://www.youtube.com/embed/qiQCdfCdUZ0",
    prerequisites: ["CCNP Routing & Switching or CCNA DC"],
    detailedSyllabus: [
      "Week 1: Cisco ACI fabric topology, APIC Controller onboarding",
      "Week 2: Tenant creation, Application Network Profiles (ANP), EPGs",
      "Week 3: Bridge Domains, VRFs, VLAN pools mapping",
      "Week 4: Contracts, Subjects, Filters configuration rules",
      "Week 5: L3Out integration, border leaf connections to external networks",
      "Week 6: L4-L7 services integration, APIC API programmability",
      "Week 7: ACI fabric firmware upgrade, troubleshooting interface logs",
      "Week 8: Multi-Pod & Multi-Site architectures, Disaster Recovery"
    ]
  }
];

const DEFAULT_USERS = [
  {
    _id: "student_default",
    name: "Praveen Yadav",
    email: "student@cnc.com",
    password: "$2a$10$7v.S1fB7X/r50r6V4kU5E.M2m0Hwq5c3Z3kC/1zZ/w4Uq4j6gYnqy", // bcrypt hash of "password123"
    enrolledCourses: ["BIG-IP F5 LTM", "PaloAlto", "MVIP"],
    certificateCode: "CNC-2026-8801",
    role: "student"
  }
];

const DEFAULT_CERTIFICATES = [
  {
    _id: "cert_1",
    certificateNumber: "CNC-2026-8801",
    studentName: "Praveen Yadav",
    course: "BIG-IP F5 LTM & Job Guarantee MVIP",
    issueDate: "2026-06-15",
    grade: "Distinction",
    status: "Verified"
  }
];

const DEFAULT_BLOGS = [
  {
    _id: "blog_1",
    title: "Understanding BIG-IP F5 LTM Load Balancing Methods",
    author: "Admin CNC",
    category: "MultiVendor",
    date: "2026-06-18",
    readTime: "5 min read",
    content: "BIG-IP F5 Local Traffic Manager (LTM) manages network traffic using various load balancing methods. The most common methods include Round Robin, Ratio, Least Connections, and Fastest. Choosing the right method depends heavily on server capacities and application state consistency requirements. In this article, we unpack how to select and configure the optimal method for web application environments.",
    comments: [
      { user: "Rohan K.", text: "This explained F5 LTM load balancing very clearly! Thanks." }
    ]
  },
  {
    _id: "blog_2",
    title: "Getting Started with Palo Alto Security Policies",
    author: "Security Architect",
    category: "Security",
    date: "2026-06-10",
    readTime: "7 min read",
    content: "Palo Alto Networks firewalls use security policies to control traffic flowing through network zones. Unlike traditional port-based firewalls, Palo Alto uses App-ID and User-ID to identify applications and users, allowing for deep, fine-grained access control. Learn how to construct rules that follow the principle of least privilege while ensuring essential applications run smoothly.",
    comments: []
  },
  {
    _id: "blog_3",
    title: "Dynamic Routing: Why Service Providers rely on BGP/MPLS",
    author: "Network Guru",
    category: "R & S / Enterprise",
    date: "2026-06-05",
    readTime: "10 min read",
    content: "Dynamic routing protocols form the backbone of modern internet routing. Border Gateway Protocol (BGP) acts as the routing engine of the Internet, while Multiprotocol Label Switching (MPLS) enables efficient data forwarding. Together, BGP and MPLS allow service providers to build scalable, private Virtual Private Networks (VPNs) for enterprises, ensuring network performance and traffic isolation.",
    comments: []
  }
];

// Initialize Mock Databases
const mockModels = {
  User: new MockModel('users', DEFAULT_USERS),
  Course: new MockModel('courses', DEFAULT_COURSES),
  Booking: new MockModel('bookings', []),
  Certificate: new MockModel('certificates', DEFAULT_CERTIFICATES),
  BlogPost: new MockModel('blogs', DEFAULT_BLOGS),
  ContactMessage: new MockModel('contacts', [])
};

const connectDB = async () => {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    console.log("No MONGODB_URI environment variable detected. Using Local JSON Database Fallback.");
    isMongoConnected = false;
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected successfully.");
    isMongoConnected = true;
  } catch (err) {
    console.error(`MongoDB connection failed: ${err.message}. Switching to Local JSON Database Fallback.`);
    isMongoConnected = false;
  }
};

// Export actual mongoose models or mock model wrapper
const getModel = (name) => {
  if (!isMongoConnected) {
    return mockModels[name];
  }

  // Mongoose connection schema definitions
  switch (name) {
    case 'User':
      return mongoose.models.User || mongoose.model('User', new mongoose.Schema({
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        enrolledCourses: [String],
        certificateCode: String,
        role: { type: String, default: 'student' }
      }, { timestamps: true }));

    case 'Course':
      return mongoose.models.Course || mongoose.model('Course', new mongoose.Schema({
        title: { type: String, required: true },
        category: { type: String, required: true },
        price: Number,
        duration: String,
        description: String,
        demoVideoUrl: String,
        prerequisites: [String],
        detailedSyllabus: [String]
      }));

    case 'Booking':
      return mongoose.models.Booking || mongoose.model('Booking', new mongoose.Schema({
        userId: String,
        userName: String,
        rackType: String,
        date: String,
        slot: String,
        cost: Number,
        status: { type: String, default: 'Confirmed' }
      }, { timestamps: true }));

    case 'Certificate':
      return mongoose.models.Certificate || mongoose.model('Certificate', new mongoose.Schema({
        certificateNumber: { type: String, required: true, unique: true },
        studentName: { type: String, required: true },
        course: { type: String, required: true },
        issueDate: String,
        grade: String,
        status: { type: String, default: 'Verified' }
      }));

    case 'BlogPost':
      return mongoose.models.BlogPost || mongoose.model('BlogPost', new mongoose.Schema({
        title: { type: String, required: true },
        author: String,
        category: String,
        date: String,
        readTime: String,
        content: String,
        comments: [{ user: String, text: String, date: { type: Date, default: Date.now } }]
      }));

    case 'ContactMessage':
      return mongoose.models.ContactMessage || mongoose.model('ContactMessage', new mongoose.Schema({
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: String,
        courseInterest: String,
        message: String
      }, { timestamps: true }));
  }
};

module.exports = {
  connectDB,
  getIsMongoConnected: () => isMongoConnected,
  getModels: () => ({
    User: getModel('User'),
    Course: getModel('Course'),
    Booking: getModel('Booking'),
    Certificate: getModel('Certificate'),
    BlogPost: getModel('BlogPost'),
    ContactMessage: getModel('ContactMessage')
  })
};
