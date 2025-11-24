import React from 'react';
import { useAuth } from '../contexts/AuthContext';

interface UserProfileProps {
  className?: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ className = '' }) => {
  const { user, logoutUser } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className={`user-profile ${className}`}>
      <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
        {/* User Avatar */}
        <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {user.name?.charAt(0) || user.username?.charAt(0) || 'K'}
        </div>

        {/* User Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-slate-900 truncate">
            {user.name || user.username}
          </h3>
          <p className="text-sm text-slate-600 truncate">
            {user.email || user.userId}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={logoutUser}
            className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            title="Logout"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>

      {/* Additional User Details */}
      {(user.phone || user.telegramId || user.walletAddress) && (
        <div className="mt-4 space-y-2 text-sm">
          {user.phone && (
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Phone:</span>
              <span className="text-slate-700">{user.phone}</span>
            </div>
          )}
          {user.telegramId && (
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Telegram:</span>
              <span className="text-slate-700">@{user.telegramId}</span>
            </div>
          )}
          {user.walletAddress && (
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Wallet:</span>
              <span className="text-slate-700 font-mono text-xs">
                {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};