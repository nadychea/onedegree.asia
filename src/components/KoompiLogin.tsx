import React from 'react';
import { useAuth } from '../contexts/AuthContext';

interface KoompiLoginProps {
  onSuccess?: () => void;
  className?: string;
}

export const KoompiLogin: React.FC<KoompiLoginProps> = ({
  onSuccess,
  className = ''
}) => {
  const { login, isLoading, error, clearError } = useAuth();

  const handleLogin = () => {
    clearError();
    onSuccess?.();
    login();
  };

  return (
    <div className={`koompi-login ${className}`}>
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
          <button
            onClick={clearError}
            className="mt-2 text-xs text-red-500 hover:text-red-700 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <button
        onClick={handleLogin}
        disabled={isLoading}
        className="group relative w-full flex items-center justify-center px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-slate-900 hover:border-slate-800"
      >
        <div className="flex items-center gap-3">
          {/* Koompi Logo/Icon */}
          <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-white">K</span>
          </div>

          <span className="text-lg">
            {isLoading ? 'Connecting...' : 'Continue with KOOMPI'}
          </span>
        </div>

        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
      </button>

      <p className="mt-4 text-xs text-slate-500 text-center">
        By continuing, you agree to authenticate through KOOMPI's secure OAuth service.
      </p>
    </div>
  );
};