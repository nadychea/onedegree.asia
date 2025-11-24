import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTelegram } from '../hooks/useTelegram';
import { TelegramUser } from '../types';

interface NavProps {
    user: TelegramUser | null;
    setUser: (user: TelegramUser | null) => void;
}

export const Nav: React.FC<NavProps> = ({ user }) => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Programs', path: '/programs' },
        { name: 'About', path: '/about' },
        { name: 'Writings', path: '/writings' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <nav className="w-full bg-white border-b border-gray-100">
            <div className="max-w-content-wide mx-auto px-6 py-6 flex justify-between items-end">
                <Link
                    to="/"
                    className="cursor-pointer font-serif text-3xl md:text-4xl font-bold tracking-tight hover:opacity-70 transition-opacity leading-none"
                >
                    OneDegree
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 pb-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm tracking-wide transition-all ${isActive(link.path)
                                ? 'text-black font-bold border-b-2 border-black'
                                : 'text-gray-500 hover:text-black font-medium'
                                }`}
                        >
                            {link.name}
                        </Link>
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
                    className="md:hidden text-sm font-medium pb-1"
                >
                    {isMobileMenuOpen ? 'Close' : 'Menu'}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white absolute w-full h-screen">
                    <div className="px-6 py-8 flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`text-left font-serif text-3xl ${isActive(link.path) ? 'text-black' : 'text-gray-400'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};
