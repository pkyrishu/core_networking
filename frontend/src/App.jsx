import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import LeadPopup from './components/LeadPopup';

// Page components
import Home from './pages/Home';
import Courses from './pages/Courses';
import Explore from './pages/Explore';
import CourseDetail from './pages/CourseDetail';
import RackRental from './pages/RackRental';
import Blog from './pages/Blog';
import OurVictory from './pages/OurVictory';
import ECertificate from './pages/ECertificate';
import Contact from './pages/Contact';
import AppLogin from './pages/AppLogin';

// Styles
import './styles/global.css';
import './styles/navbar.css';
import './styles/components.css';
import './styles/dashboard.css';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          {/* Header */}
          <Navbar />
          
          {/* Global lead modal trigger */}
          <LeadPopup />
          
          {/* Main content body */}
          <main style={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/course/:courseId" element={<CourseDetail />} />
              <Route path="/rack-rental" element={<RackRental />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/victory" element={<OurVictory />} />
              <Route path="/certificate" element={<ECertificate />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<AppLogin />} />
            </Routes>
          </main>

          {/* Footer & Floating widgets */}
          <Footer />
          <WhatsAppWidget />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
