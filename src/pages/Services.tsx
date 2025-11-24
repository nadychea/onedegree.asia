import React from 'react';
import { ViewState } from '../types';

interface ServicesProps {
  setView: (v: ViewState) => void;
}

export const Services: React.FC<ServicesProps> = ({ setView }) => (
  <div className="py-20 md:py-32 animate-fade-in">
    <div className="max-w-content-wide mx-auto px-6">
      <h1 className="text-4xl md:text-5xl font-semibold mb-6 max-w-2xl">
        Coaching Programs
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mb-20 max-w-2xl leading-relaxed">
        We serve leadership teams and executives navigating complexity, change, and growth. Our work focuses on strategic alignment, psychological safety, and sustainable high performance.
      </p>

      <div className="space-y-16">
        {/* For Organizations */}
        <section className="border-t border-gray-200 pt-16">
          <div className="max-w-3xl">
            <div className="text-sm text-gray-600 mb-4">For Organizations</div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Leadership & Culture Development
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Strategic facilitation and culture design for leadership teams. We help organizations build alignment, resolve conflict, and navigate change.
            </p>
            <ul className="space-y-3 mb-10 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                Executive offsites and strategic alignment
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                Leadership development programs
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                Conflict resolution and team dynamics
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                Change management and resilience
              </li>
            </ul>
            <button
              onClick={() => setView(ViewState.CONTACT)}
              className="btn-primary"
            >
              Inquire for Enterprise
            </button>
          </div>
        </section>

        {/* For Individuals */}
        <section className="border-t border-gray-200 pt-16">
          <div className="max-w-3xl">
            <div className="text-sm text-gray-600 mb-4">For Individuals</div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Executive Coaching
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Bespoke, high-touch engagement for C-suite executives and founders navigating complex transitions. Limited availability (maximum 5 active clients).
            </p>
            <ul className="space-y-3 mb-10 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                1:1 strategic sounding board
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                Political and stakeholder mapping
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400 mt-1">•</span>
                Legacy definition
              </li>
            </ul>
            <button
              onClick={() => setView(ViewState.CONTACT)}
              className="btn-secondary"
            >
              Apply for Waiting List
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
);
