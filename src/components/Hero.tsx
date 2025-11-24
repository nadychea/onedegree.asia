import React from 'react';
import { ViewState } from '../types';

interface HeroProps {
  setView: (v: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ setView }) => (
  <section className="min-h-screen flex items-center justify-center px-6 py-20 md:py-0">
    <div className="max-w-content-wide w-full">
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        {/* BIG Typography Headline */}
        <div className="md:col-span-8 lg:col-span-7">
          <h1 className="font-display font-medium text-5xl md:text-huge lg:text-massive xl:text-colossal leading-none mb-8 text-slate-900">
            COACHING
            <br />
            <span className="text-amber-500">LEADERS</span>
            <br />
            TO SCALE
          </h1>
          <div className="max-w-lg">
            <p className="text-lg md:text-xl font-sans text-slate-600 leading-relaxed mb-8">
              Strategic clarity for leadership teams navigating the complexity of growth in the AI era.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setView(ViewState.SERVICES)}
                className="inline-flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors text-lg"
              >
                Begin Your Journey
              </button>
              <button
                onClick={() => setView(ViewState.ABOUT)}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-900 hover:bg-slate-900 text-slate-900 hover:text-white font-medium transition-colors text-lg"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Side Content */}
        <div className="md:col-span-4 lg:col-span-5 space-y-8">
          <div className="border-t-2 border-amber-500 pt-6">
            <p className="text-sm font-mono text-amber-600 uppercase tracking-wider mb-2">Founded 2024</p>
            <p className="text-sm font-sans text-slate-600 leading-relaxed">
              OneDegree brings together proven frameworks from Silicon Valley's fastest-growing companies to help leadership teams achieve breakthrough performance.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-sm font-sans text-slate-700">15+ Years Combined Experience</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-sm font-sans text-slate-700">50+ Leaders Transformed</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="text-sm font-sans text-slate-700">AI-First Methodology</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
