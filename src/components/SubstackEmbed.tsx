import React from 'react';

export const SubstackEmbed: React.FC = () => {
  return (
    <div className="my-12 p-8 bg-slate-50 border border-slate-100 rounded-sm text-center">
      <h3 className="font-serif text-2xl mb-2 text-slate-900">The One Degree Newsletter</h3>
      <p className="text-slate-600 mb-6 font-light">Insights on leadership, performance, and the human mind. Delivered sparingly.</p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Your email address" 
          className="w-full px-4 py-2 border border-slate-300 rounded-sm focus:outline-none focus:border-slate-900 transition-colors"
        />
        <button className="w-full sm:w-auto px-6 py-2 bg-slate-900 text-white font-medium rounded-sm hover:bg-slate-800 transition-colors">
          Subscribe
        </button>
      </div>
      <p className="text-xs text-slate-400 mt-4">Hosted on Substack. No spam.</p>
    </div>
  );
};
