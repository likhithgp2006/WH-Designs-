import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User, Eye, EyeOff, Shield, ArrowRight, Sparkles, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, register, isAuthenticated, hasAdmin } = useAuth();
  const toast = useToast();

  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@whdesigns.com');
  const [password, setPassword] = useState('Admin@123');

  // Forgot password modal state
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  // If already authenticated, redirect to admin
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Please enter your email and password');
      return;
    }

    setLoading(true);
    if (isRegistering) {
      if (!name.trim()) {
        toast.error('Please enter your full name');
        setLoading(false);
        return;
      }
      const res = await register(name, email, password);
      if (res.success) {
        toast.success('Admin account created! Redirecting to dashboard...');
        navigate('/admin');
      } else {
        toast.error(res.message);
      }
    } else {
      const res = await login(email, password);
      if (res.success) {
        toast.success('Welcome back, Admin!');
        navigate('/admin');
      } else {
        toast.error(res.message);
      }
    }
    setLoading(false);
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      toast.error('Please enter your registered email');
      return;
    }
    setForgotLoading(true);
    try {
      const res = await api.post('/auth/forgot-password', { email: forgotEmail });
      toast.success(res.data.message || 'Password reset link sent to your email.');
      setForgotModalOpen(false);
      setForgotEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send reset link.');
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-24 pb-16 relative overflow-hidden text-white">
      {/* Background Animated Video / Laser Streaks */}
      {/* 
        LOGIN ANIMATION ASSET LOCATION:
        Video placed at: /client/public/assets/login-animation.mp4
      */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <video
          src="/assets/login-animation.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35 filter contrast-125 scale-105"
        />
        <div className="absolute inset-0 bg-radial-gradient opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
      </div>

      {/* Main Card with Red Glow Border */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-neutral-950/90 border border-[#E10600]/50 p-8 sm:p-10 shadow-[0_0_50px_rgba(225,6,0,0.35)] backdrop-blur-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-black border border-[#E10600]/40 flex items-center justify-center text-[#E10600] mx-auto mb-4 shadow-[0_0_20px_rgba(225,6,0,0.3)]">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
            WH DESIGNS <span className="text-[#E10600] text-glow">STUDIO</span>
          </h1>
          <p className="text-xs text-neutral-400 mt-1 uppercase tracking-widest font-bold">
            {isRegistering ? 'Register New Admin Account' : 'Authorized Personnel Access'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Field (if registering) */}
          {isRegistering && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Master Admin"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all"
                />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@whdesigns.com"
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                Password
              </label>
              {!isRegistering && (
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs text-[#E10600] hover:underline font-semibold"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full pl-11 pr-11 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                aria-label="Toggle password view"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:bg-[#ff2620] hover:shadow-[0_0_35px_rgba(225,6,0,0.8)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-6"
          >
            {loading ? (
              <span>AUTHENTICATING...</span>
            ) : (
              <>
                <span>{isRegistering ? 'CREATE ADMIN ACCOUNT' : 'ENTER ADMIN PORTAL'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Master Admin Single Account Protocol */}
        <div className="mt-6 pt-6 border-t border-neutral-900 text-center">
          <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-900/60 text-xs text-neutral-300 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-neutral-400">Master Admin:</span>
              <span className="font-mono text-white text-[11px]">admin@whdesigns.com</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-neutral-400">Default Password:</span>
              <span className="font-mono text-[#E10600] text-[11px] font-bold">Admin@123</span>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[11px] text-neutral-500">
              Single Master Administrator System Active • Secured by Bcrypt & JWT
            </span>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-3xl bg-neutral-950 border border-[#E10600]/40 p-8 shadow-[0_0_40px_rgba(225,6,0,0.35)]">
            <button
              onClick={() => setForgotModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black uppercase text-white mb-2">
              PASSWORD <span className="text-[#E10600]">RECOVERY</span>
            </h3>
            <p className="text-xs text-neutral-400 mb-6">
              Enter your registered administrator email address. We will send you a secure 15-minute reset link.
            </p>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="admin@whdesigns.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={forgotLoading}
                className="w-full py-3.5 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_15px_#E10600] hover:bg-[#ff2620] transition-all disabled:opacity-50"
              >
                {forgotLoading ? 'SENDING RESET LINK...' : 'SEND RESET LINK'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
