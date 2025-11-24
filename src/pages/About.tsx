import React from 'react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => (
  <div className="py-24 md:py-40 animate-fade-in">
    <div className="max-w-content-wide mx-auto px-6">
      <h1 className="font-serif text-6xl md:text-8xl font-bold mb-12 max-w-4xl leading-[0.9] tracking-tight">
        The OneDegree<br />Approach
      </h1>
      <p className="text-xl md:text-2xl text-gray-600 mb-24 max-w-3xl leading-relaxed font-light">
        We reject the myth of transformation. Massive change is a lie sold to people afraid of small moves. One degree is invisible. One degree is everything.
      </p>

      {/* The Philosophy */}
      <div className="border-t border-black pt-16 mb-24">
        <div className="grid md:grid-cols-12 gap-12 md:gap-24">
          <div className="md:col-span-4">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              The One<br />Degree Shift
            </h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <p className="text-xl text-gray-600 leading-relaxed">
              A plane leaving New York for Los Angeles shifts its trajectory by one degree. At takeoff, the shift is invisible. By landing, you're in San Diego—674 miles off course.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              This is how lives diverge. Not through dramatic reinventions. Through small, precise shifts compounded over time. One conversation. One permission. One truth spoken aloud.
            </p>
            <p className="text-xl text-gray-900 leading-relaxed font-medium">
              We don't architect transformation. We engineer precision.
            </p>
          </div>
        </div>
      </div>

      {/* The Methodology */}
      <div className="border-t border-black pt-16 mb-24">
        <div className="grid md:grid-cols-12 gap-12 md:gap-24">
          <div className="md:col-span-4">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
              How We<br />Work
            </h2>
          </div>
          <div className="md:col-span-8 space-y-12 md:space-y-16">
            <div className="group relative">
              <span className="hidden md:block absolute -left-12 -top-8 text-9xl font-serif text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity select-none z-0">1</span>
              <div className="relative z-10">
                <span className="block text-sm font-bold uppercase tracking-widest mb-4 text-gray-400 group-hover:text-black transition-colors">01. Excavation</span>
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4">Dismantle the Performance Persona</h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                  The version of you showing up to lead isn't you—it's the operating system you built to survive. We map the architecture of pretending and identify where power is leaking.
                </p>
              </div>
            </div>

            <div className="group relative">
              <span className="hidden md:block absolute -left-12 -top-8 text-9xl font-serif text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity select-none z-0">2</span>
              <div className="relative z-10">
                <span className="block text-sm font-bold uppercase tracking-widest mb-4 text-gray-400 group-hover:text-black transition-colors">02. Facilitation</span>
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4">Metabolize Unspoken Truth</h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                  The conversations your team is avoiding are eating you from the inside. We create the conditions for truth-telling—not as therapy, but as strategic advantage.
                </p>
              </div>
            </div>

            <div className="group relative">
              <span className="hidden md:block absolute -left-12 -top-8 text-9xl font-serif text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity select-none z-0">3</span>
              <div className="relative z-10">
                <span className="block text-sm font-bold uppercase tracking-widest mb-4 text-gray-400 group-hover:text-black transition-colors">03. Engineering</span>
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4">Architect the Irreversible Action</h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                  Insight without instinct is intellectual masturbation. We identify the single move—one degree—that makes returning to your old self structurally impossible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The Operator */}
      <div className="border-t border-black pt-16">
        <div className="max-w-4xl">
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Who We Are
          </h2>
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-full md:w-1/3 aspect-[3/4] bg-gray-100 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Placeholder for team/founder image */}
              <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200">
                OneDegree
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="font-serif text-3xl font-bold mb-2">OneDegree Collective</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Phnom Penh, Cambodia</p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We are a collective of operators-turned-facilitators based in Cambodia, serving leaders across Southeast Asia and beyond. We've built companies, led teams, and navigated the exact political dynamics we now help others architect.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                This isn't theoretical. We don't teach frameworks downloaded from business school. We facilitate the messy, high-stakes work of leading humans through complexity—because we've done it ourselves.
              </p>
              <p className="text-lg text-gray-900 leading-relaxed mb-8 font-medium">
                We reject the performance. We architect precision. We facilitate the one degree shift.
              </p>
              <Link
                to="/contact"
                className="text-lg font-medium underline underline-offset-8 decoration-1 hover:decoration-2 transition-all"
              >
                Work with Us →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
