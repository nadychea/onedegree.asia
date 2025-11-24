import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { AiWidget } from './components/AiWidget';
import { AuthProvider } from './contexts/AuthContext';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { LifetimeDeal } from './pages/LifetimeDeal';
import { Referral } from './pages/Referral';
import { Writings } from './pages/Writings';
import { Contact } from './pages/Contact';
import { AuthCallback } from './components/AuthCallback';
import { TelegramUser, ViewState } from './types';

export default function App() {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Initialize Telegram WebApp if available
    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  }, [view]);

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
          <Nav current={view} setView={setView} user={user} setUser={setUser} />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home setView={setView} />} />
              <Route path="/services" element={<Services setView={setView} />} />
              <Route path="/about" element={<About />} />
              <Route path="/lifetime-deal" element={<LifetimeDeal />} />
              <Route path="/referral" element={<Referral />} />
              <Route path="/writings" element={<Writings />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer setView={setView} />
          <AiWidget />
        </div>
      </AuthProvider>
    </Router>
  );
}
