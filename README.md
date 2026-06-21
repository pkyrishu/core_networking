# CNC Networking Academy Portal

A premium, fully responsive, and mobile-friendly MERN stack application built for the **CNC Networking Academy ("Growing Dreams...")**. 

This system handles courses, rack bookings, student certifications, contact queries, and blogs dynamically.

## 🚀 Key Features

1. **Header Topbar & Sticky Menu**: Integrated business hours, mobile-first navigation menu, search panel, and multi-level Courses dropdown menu:
   - **R & S / Enterprise**: Advance Routing, Switching, Security
   - **Security**: PaloAlto, FortiGate, ASA, CEH, SDWAN
   - **MultiVendor**: BIG-IP F5 LTM, BIG-IP F5 GTM, BIG-IP F5 ASM, WireShark, MVIP
   - **Web-Development**: HTML/CSS/Java-Script, PHP, MySQL, Node.JS, MongoDB, PDO
   - **Automation**: Devnet 200-901
   - **DC**: ACI 300-620
2. **Hero Carousel & numerical statistics counter**: Automatic slide progression highlighting job guarantees and physical device topologies.
3. **Interactive Rack Rentals Booking**: Time-slot reservation system with automatic price calculation and VPN receipt generation.
4. **Certificate verification Portal**: Search for candidate credentials (e.g. `CNC-2026-8801`) and trigger celebratory virtual confetti.
5. **Technical Blogs**: Features searching, filtering, and comment postings.
6. **Floating WhatsApp Chatbox**: Integrated direct chat widget mapping to `wa.me` phone forwarding.
7. **Student Dashboard Portal**: JWT-authenticated login/register page where students download syllabi, view active connection VPN credentials, and manage rental sessions.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite SPA), React Router v6, Lucide Icons, Canvas-Confetti
- **Backend**: Node.js, Express, JWT, Bcrypt.js, Morgan
- **Database Layer**: MongoDB (Mongoose ORM) with **automatic local JSON-file fallback** if MongoDB is offline or unconfigured.

---

## 💻 Quick Start & Running Locally

Ensure Node.js is installed, then execute:

```bash
# 1. Install all dependencies (Root, Backend, and Frontend)
npm run install-all

# 2. Boot both Backend API and Frontend Client concurrently
npm run dev
```

The application will launch:
- **Client Frontend**: `http://localhost:5173/`
- **Server Backend**: `http://localhost:5000/`

---

## 🔒 Demo Portal Credentials

To test the student portal, navigate to **App Login** and use:
- **Email**: `student@cnc.com`
- **Password**: `password123`

To verify an official CCIE Certificate, navigate to **E Certificate** and enter:
- **Code**: `CNC-2026-8801`
