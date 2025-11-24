import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => (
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
          <h4 className="text-sm font-medium mb-4">Programs</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/programs" className="hover:text-black transition">Coaching Programs</Link></li>
            <li><Link to="/about" className="hover:text-black transition">About</Link></li>
            <li><Link to="/referral" className="hover:text-black transition">Referrals</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/writings" className="hover:text-black transition">Writings</Link></li>
            <li><Link to="/contact" className="hover:text-black transition">Contact</Link></li>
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
