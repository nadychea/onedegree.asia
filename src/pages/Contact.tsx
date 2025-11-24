import React from 'react';

export const Contact: React.FC = () => (
  <div className="py-12 md:py-40 animate-fade-in">
    <div className="max-w-content-wide mx-auto px-6">
      <div className="grid md:grid-cols-12 gap-12 md:gap-24">
        <div className="md:col-span-5">
          <h1 className="font-serif text-5xl md:text-8xl font-bold mb-8 leading-[0.9] tracking-tight">
            Get in<br />Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 md:mb-12 leading-relaxed font-light">
            Ready to make the shift? Tell us about your situation. We read every message personally. No automated replies.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-2">Email</h3>
              <a href="mailto:connect@onedegree.asia" className="text-lg text-gray-600 hover:text-black transition-colors border-b border-gray-300 hover:border-black pb-1">
                connect@onedegree.asia
              </a>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold mb-2">Office</h3>
              <p className="text-lg text-gray-600">
                Phnom Penh, Cambodia<br />
                Available globally via Zoom
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <form className="space-y-8 pt-4">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-bold uppercase tracking-widest text-gray-500">Name</label>
                <input
                  type="text"
                  className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-lg"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold uppercase tracking-widest text-gray-500">Email</label>
                <input
                  type="email"
                  className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-lg"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold uppercase tracking-widest text-gray-500">Subject</label>
              <select className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-lg text-gray-600">
                <option>General Inquiry</option>
                <option>Executive Coaching</option>
                <option>Corporate Training</option>
                <option>Speaking Engagement</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold uppercase tracking-widest text-gray-500">Message</label>
              <textarea
                rows={4}
                className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition-colors bg-transparent text-lg resize-none"
                placeholder="Tell us about your needs..."
              ></textarea>
            </div>

            <button className="btn-primary text-white text-lg px-10 py-4 w-full md:w-auto mt-8">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);
