import React from 'react';
import { ViewState } from '../types';

interface FooterProps {
  setView: (v: ViewState) => void;
}

export const Footer: React.FC<FooterProps> = ({ setView }) => (
  <footer className="border-t border-gray-200 py-16 mt-auto">
    <div className="max-w-content-wide mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="font-semibold text-base mb-4">OneDegree</div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Executive coaching for the AI era.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><button onClick={() => setView(ViewState.SERVICES)} className="hover:text-black transition">Coaching Programs</button></li>
            <li><button onClick={() => setView(ViewState.ABOUT)} className="hover:text-black transition">About</button></li>
            <li><button onClick={() => setView(ViewState.REFERRAL)} className="hover:text-black transition">Referrals</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><button onClick={() => setView(ViewState.WRITINGS)} className="hover:text-black transition">Writings</button></li>
            <li><button onClick={() => setView(ViewState.CONTACT)} className="hover:text-black transition">Contact</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4">Connect</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="#" className="hover:text-black transition">LinkedIn</a></li>
            <li><a href="#" className="hover:text-black transition">Email</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-8 text-xs text-gray-600">
        <p>© {new Date().getFullYear()} OneDegree. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
