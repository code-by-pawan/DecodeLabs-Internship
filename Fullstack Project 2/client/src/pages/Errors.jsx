import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, HelpCircle, ServerCrash, Home, ArrowLeft } from 'lucide-react';
import RippleButton from '../components/RippleButton.jsx';

// 404 Not Found Page
export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-mesh bg-[var(--bg-primary)]">
      <div className="text-center max-w-md space-y-6">
        
        {/* Animated Icon Header */}
        <div className="flex justify-center">
          <div className="relative p-6 bg-indigo-500/10 text-indigo-500 rounded-full border border-indigo-500/15 animate-bounce">
            <HelpCircle className="w-16 h-16" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-extrabold text-indigo-500 tracking-tight">404</h1>
          <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">Page Not Found</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            The path you are trying to reach doesn't exist, or has been relocated to another workspace area.
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-4">
          <RippleButton
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 bg-white/5 border border-zinc-200/5 hover:bg-white/10 text-[var(--text-primary)] font-bold rounded-xl text-sm flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </RippleButton>
          <RippleButton
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm flex items-center gap-1.5 shadow-lg shadow-indigo-600/10"
          >
            <Home className="w-4 h-4" />
            <span>Dashboard</span>
          </RippleButton>
        </div>
      </div>
    </div>
  );
};

// 401 Unauthorized Page
export const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-mesh bg-[var(--bg-primary)]">
      <div className="text-center max-w-md space-y-6">
        
        {/* Animated Icon Header */}
        <div className="flex justify-center">
          <div className="relative p-6 bg-rose-500/10 text-rose-500 rounded-full border border-rose-500/15">
            <ShieldAlert className="w-16 h-16 animate-pulse" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-extrabold text-rose-500 tracking-tight">401</h1>
          <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">Access Denied</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Your login session has expired, or you do not have permission to view this resource. Please sign back in.
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-4">
          <RippleButton
            onClick={() => navigate('/login')}
            className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-sm flex items-center gap-1.5 shadow-lg shadow-rose-600/10"
          >
            <span>Sign In</span>
          </RippleButton>
        </div>
      </div>
    </div>
  );
};

// 500 Internal Server Error Page
export const ServerError = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-mesh bg-[var(--bg-primary)]">
      <div className="text-center max-w-md space-y-6">
        
        {/* Animated Icon Header */}
        <div className="flex justify-center">
          <div className="relative p-6 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/15">
            <ServerCrash className="w-16 h-16" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-extrabold text-amber-500 tracking-tight">500</h1>
          <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">Server Breakdown</h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            The API server encountered an unexpected error. Please verify the backend logs, or click retry.
          </p>
        </div>

        <div className="flex gap-4 justify-center pt-4">
          <RippleButton
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm flex items-center gap-1.5 shadow-lg shadow-indigo-600/10"
          >
            <span>Retry Connection</span>
          </RippleButton>
        </div>
      </div>
    </div>
  );
};
