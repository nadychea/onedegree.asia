import React, { useState } from 'react';
import { TelegramUser, ViewState } from '../types';
import { TelegramLoginButton } from './TelegramLoginButton';

interface NavProps {
  current: ViewState;
  setView: (v: ViewState) => void;
  user: TelegramUser | null;
  setUser: (u: TelegramUser) => void;
}

export const Nav: React.FC<NavProps> = ({ current, setView, user, setUser }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Services', view: ViewState.SERVICES },
    { name: 'About', view: ViewState.ABOUT },
    { name: 'Writings', view: ViewState.WRITINGS },
    { name: 'Contact', view: ViewState.CONTACT },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="max-w-content-wide mx-auto px-6 py-4 flex justify-between items-center">
        <div
          onClick={() => setView(ViewState.HOME)}
          className="cursor-pointer text-base font-semibold tracking-tight hover:opacity-70 transition-opacity"
        >
          OneDegree
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => setView(link.view)}
              className={`text-sm transition-colors ${current === link.view
                  ? 'text-black font-medium'
                  : 'text-gray-600 hover:text-black'
                }`}
            >
              {link.name}
            </button>
          ))}

          {user && (
            <div className="flex items-center gap-2 pl-6 border-l border-gray-200">
              {user.photo_url && (
                <img src={user.photo_url} alt={user.first_name} className="w-6 h-6 rounded-full" />
              )}
              <span className="text-xs text-gray-600">{user.first_name}</span>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-sm font-medium"
        >
          {isMobileMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => { setView(link.view); setIsMobileMenuOpen(false); }}
                className={`text-left text-base ${current === link.view ? 'text-black font-medium' : 'text-gray-600'
                  }`}
              >
                {link.name}
              </button>
            ))}
            {user && (
              <div className="pt-4 border-t border-gray-200 flex items-center gap-2">
                {user.photo_url && (
                  <img src={user.photo_url} alt={user.first_name} className="w-6 h-6 rounded-full" />
                )}
                <span className="text-sm text-gray-600">{user.first_name}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
