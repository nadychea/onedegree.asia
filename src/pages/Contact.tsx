import React from 'react';

export const Contact: React.FC = () => (
  <section className="max-w-content mx-auto px-6 py-20 md:py-32 animate-fade-in">
    <h1 className="text-4xl md:text-5xl font-semibold mb-4">Get in Touch</h1>
    <p className="text-lg text-gray-600 mb-12 max-w-xl">
      OneDegree accepts a limited number of corporate partnerships. Please provide details about your current strategic landscape.
    </p>

    <form className="space-y-6 max-w-xl" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Name</label>
          <input type="text" className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:ring-0 outline-none transition-colors" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input type="email" className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:ring-0 outline-none transition-colors" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Engagement Type</label>
        <select className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:ring-0 outline-none transition-colors">
          <option>Corporate Leadership Program</option>
          <option>Executive Coaching (Individual)</option>
          <option>Speaking / Workshop</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Message</label>
        <textarea rows={5} placeholder="Describe your challenge or objective..." className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:ring-0 outline-none transition-colors resize-none"></textarea>
      </div>

      <button className="btn-primary w-full">
        Send Message
      </button>
    </form>

    <div className="mt-12 pt-8 border-t border-gray-200 max-w-xl">
      <p className="text-sm text-gray-600">
        General inquiries: <a href="mailto:team@onedegree.asia" className="text-black hover:underline">team@onedegree.asia</a>
      </p>
    </div>
  </section>
);
