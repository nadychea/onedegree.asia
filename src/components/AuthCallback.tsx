import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const AuthCallback: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, error } = useAuth();
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const code = searchParams.get('code');
    const errorParam = searchParams.get('error');

    if (errorParam) {
      setIsProcessing(false);
      setTimeout(() => {
        navigate('/?error=' + encodeURIComponent(`Authentication failed: ${errorParam}`), { replace: true });
      }, 2000);
      return;
    }

    if (!code && !isAuthenticated && !error) {
      // No code parameter, redirect to home
      navigate('/', { replace: true });
      return;
    }

    // If we have authenticated successfully or have an error, redirect after a brief delay
    if (isAuthenticated || error) {
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 1000);
    }

    setIsProcessing(false);
  }, [searchParams, navigate, isAuthenticated, error]);

  if (isProcessing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-amber-500 rounded-full mx-auto flex items-center justify-center animate-pulse">
              <span className="text-2xl font-bold text-white">K</span>
            </div>
          </div>
          <h2 className="text-2xl font-serif font-medium text-slate-900 mb-4">
            Completing Authentication
          </h2>
          <p className="text-slate-600 mb-8">
            Please wait while we verify your credentials...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="mb-8">
            <div className="w-16 h-16 bg-red-500 rounded-full mx-auto flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-serif font-medium text-slate-900 mb-4">
            Authentication Failed
          </h2>
          <p className="text-slate-600 mb-8">
            {error}
          </p>
          <div className="animate-pulse text-sm text-slate-500">
            Redirecting you back...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full mx-auto flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-serif font-medium text-slate-900 mb-4">
          Authentication Successful
        </h2>
        <p className="text-slate-600">
          Welcome back! Redirecting you to OneDegree...
        </p>
      </div>
    </div>
  );
};