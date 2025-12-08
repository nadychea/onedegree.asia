import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { AiWidget } from './components/AiWidget';
import { AuthProvider } from './contexts/AuthContext';
import { Home } from './pages/Home';
import { Programs } from './pages/Programs';
import { About } from './pages/About';
import { LifetimeDeal } from './pages/LifetimeDeal';
import { Referral } from './pages/Referral';
import { Writings } from './pages/Writings';
import { Contact } from './pages/Contact';
import { ProgramContent } from './pages/ProgramContent';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { AuthCallback } from './components/AuthCallback';
import { TelegramUser } from './types';

function AppContent() {
  const [user, setUser] = useState<TelegramUser | null>(null);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    // Initialize Telegram WebApp if available
    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
      <Nav user={user} setUser={setUser} />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/content" element={<ProgramContent />} />
          <Route path="/about" element={<About />} />
          <Route path="/lifetime-deal" element={<LifetimeDeal />} />
          <Route path="/referral" element={<Referral />} />
          <Route path="/writings" element={<Writings />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
      <AiWidget />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
