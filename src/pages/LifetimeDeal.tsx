import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SYLLABUS } from '../data/content';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

export const LifetimeDeal: React.FC = () => {
  const { isAuthenticated, user, login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    if (!isAuthenticated) {
      login();
      return;
    }

    if (user?.isEnrolled) {
      navigate('/programs');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/payment/create-intent');
      const { paymentUrl } = response.data;
      window.location.href = paymentUrl;
    } catch (error) {
      console.error('Payment creation failed:', error);
      alert('Failed to initiate payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
  <section className="pt-24 sm:pt-32 animate-fade-in bg-slate-50 min-h-screen pb-24">
    {/* Hero Section */}
    <div className="max-w-4xl mx-auto px-6 text-center mb-16">
      <div className="inline-block bg-gold-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 mb-6 rounded-sm">
        Limited Cohort: First 1,000 Members
      </div>
      <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 mb-8 leading-tight">The Self-Leadership Accelerator</h2>
      <div className="prose prose-lg mx-auto text-slate-600 leading-relaxed mb-10">
        <p className="font-medium text-slate-800 italic text-xl">
          "You don't discover yourself. You dismantle everything that's not you, until there is you."
        </p>
        <p>
          Leadership comes from within. You cannot lead others if you cannot lead yourself. 
          This isn't a course you watch; it's a 4-week active crucible designed to architect your self-trust.
        </p>
      </div>
    </div>

    {/* Program Pillars */}
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 mb-20">
      <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm">
        <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center font-serif text-xl mb-6">1</div>
        <h3 className="font-bold text-slate-900 text-lg mb-3">The Dismantling</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          We strip away the noise, the "shoulds," and the expectations. You will connect to your uncompromised essence—the source of your actual power.
        </p>
      </div>
      <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm">
        <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center font-serif text-xl mb-6">2</div>
        <h3 className="font-bold text-slate-900 text-lg mb-3">Courageous Action</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Real change comes from action, not reading. You will execute "tiny courageous actions" daily. Fieldwork is mandatory.
        </p>
      </div>
      <div className="bg-white p-8 rounded-sm border border-slate-100 shadow-sm">
        <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center font-serif text-xl mb-6">3</div>
        <h3 className="font-bold text-slate-900 text-lg mb-3">Embodied Trust</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          By the end of 4 weeks, you won't just "know" your potential intellectually. You will feel the confidence in your body.
        </p>
      </div>
    </div>

    {/* Syllabus Preview */}
    <div className="max-w-4xl mx-auto px-6 mb-20">
      <h3 className="font-serif text-3xl text-slate-900 mb-10 text-center">Curriculum Breakdown</h3>
      <div className="space-y-6">
        {SYLLABUS.map((module, idx) => (
          <div key={idx} className="bg-white border-l-4 border-slate-900 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{module.week}</span>
              <h4 className="text-xl font-serif text-slate-900 font-medium">{module.title}: <span className="text-slate-600">{module.subtitle}</span></h4>
            </div>
            <p className="text-slate-600 mb-4 leading-relaxed">{module.desc}</p>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-gold-600 bg-gold-50 px-3 py-1 rounded-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              {module.action}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Pricing Card */}
    <div className="max-w-5xl mx-auto px-6 mb-24">
      <div className="bg-slate-900 text-white p-8 sm:p-16 rounded-sm text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gold-500"></div>
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-block border border-slate-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-8 text-slate-400">
            Founding Member Rate
          </div>
          
          <h3 className="font-serif text-3xl sm:text-4xl mb-6">Secure Your Place in the Cohort</h3>
          <p className="text-slate-400 mb-10 leading-relaxed">
            Join the first 1,000 members committed to dismantling their limitations. 
            Includes lifetime access to the curriculum, the private Telegram community, and monthly live coaching calls.
          </p>

          <div className="flex items-baseline justify-center gap-4 mb-10">
             <span className="text-2xl text-slate-500 line-through">$299</span>
             <span className="text-6xl sm:text-7xl font-serif text-white">$50</span>
             <span className="text-slate-500 font-medium">one-time</span>
          </div>

          <button 
            onClick={handleJoin}
            disabled={loading}
            className="w-full sm:w-auto px-12 py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold uppercase tracking-widest rounded-sm shadow-lg transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 
             !isAuthenticated ? 'Login to Join' :
             user?.isEnrolled ? 'Access Materials' : 
             'Join the Accelerator'}
          </button>
          
          <p className="mt-6 text-xs text-slate-500">
            *Secure payment via Baray (KHQR, Cards). Instant access to Telegram group upon enrollment.
          </p>
        </div>
      </div>
    </div>

    {/* Buy for Others / Team Section */}
    <div className="max-w-4xl mx-auto px-6 border-t border-slate-200 pt-16">
      <div className="text-center mb-12">
        <h3 className="font-serif text-3xl text-slate-900 mb-4">Sponsor Potential</h3>
        <p className="text-slate-600">Leadership is contagious. Align your team or sponsor a high-potential peer.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Gift Option */}
        <div className="bg-white border border-slate-100 p-8 shadow-sm rounded-sm hover:border-slate-300 transition-colors text-center">
          <div className="mb-4 text-gold-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 mx-auto">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12" />
            </svg>
          </div>
          <h4 className="font-bold text-lg text-slate-900 mb-2">Gift a Seat</h4>
          <p className="text-slate-500 text-sm mb-6">Purchase a transferable access code for a colleague or friend.</p>
          <button className="w-full py-3 border border-slate-900 text-slate-900 font-bold text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors">
            Buy Gift ($50)
          </button>
        </div>

        {/* Team Bundle */}
        <div className="bg-slate-50 border border-slate-100 p-8 shadow-sm rounded-sm hover:border-slate-300 transition-colors text-center">
          <div className="mb-4 text-slate-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 mx-auto">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 5.472m0 0a5.991 5.991 0 0 0-4.561 1m0 0c0 .396.109.772.304 1.102a3 3 0 0 0 4.683-2.72 8.9 8.9 0 0 1 3.74-.479" />
            </svg>
          </div>
          <h4 className="font-bold text-lg text-slate-900 mb-2">Team Pack (5 Seats)</h4>
          <p className="text-slate-500 text-sm mb-6">Align your leadership team. Save 20% on bulk enrollment.</p>
          <button className="w-full py-3 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-slate-700 transition-colors">
            Purchase Bundle ($200)
          </button>
        </div>
      </div>
    </div>
  </section>
  );
};
