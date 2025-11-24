import React from 'react';

export const Referral: React.FC = () => (
  <section className="max-w-2xl mx-auto px-6 pt-24 sm:pt-32 animate-fade-in pb-24">
    <div className="text-center mb-12">
      <h2 className="font-serif text-4xl text-slate-900 mb-6">Nominate a Leader</h2>
      <p className="text-xl text-slate-600 mb-8">
        "Great leaders recognize potential in others."
      </p>
      <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">
        The OneDegree cohort is curated. If you know someone who is ready to dismantle their limitations and step into their power, invite them to the circle.
      </p>
    </div>

    <div className="bg-white p-8 border border-slate-100 shadow-sm rounded-sm mb-12">
      <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-6 border-b border-slate-100 pb-4">
        Referral Invitation
      </h3>
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Your Name</label>
          <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:border-slate-900 focus:bg-white focus:ring-0 outline-none transition-colors" placeholder="e.g. Sarah Jenkins" />
        </div>
        
        <div className="grid grid-cols-1 gap-4">
           <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Nominee Details</label>
           <div className="grid sm:grid-cols-2 gap-4">
             <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:border-slate-900 focus:bg-white focus:ring-0 outline-none transition-colors" placeholder="Their Name" />
             <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:border-slate-900 focus:bg-white focus:ring-0 outline-none transition-colors" placeholder="Their Email" />
           </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Personal Note (Optional)</label>
          <textarea rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-sm focus:border-slate-900 focus:bg-white focus:ring-0 outline-none transition-colors" placeholder="I thought of you because..."></textarea>
        </div>

        <button className="w-full bg-slate-900 text-white font-bold uppercase tracking-widest text-sm py-4 rounded-sm hover:bg-slate-800 transition-colors flex justify-center items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
            <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
          </svg>
          Send Nomination
        </button>
      </form>
    </div>

    <div className="bg-slate-50 p-6 rounded-sm flex items-start gap-4">
      <div className="bg-white p-2 rounded-full border border-slate-200 shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gold-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
        </svg>
      </div>
      <div>
        <h4 className="font-bold text-slate-900 text-sm mb-1">The Inner Circle Reward</h4>
        <p className="text-xs text-slate-500 leading-relaxed">
          For every 3 leaders who join via your nomination, you receive a complimentary 30-minute strategy audit with a Senior Coach.
        </p>
      </div>
    </div>
  </section>
);
