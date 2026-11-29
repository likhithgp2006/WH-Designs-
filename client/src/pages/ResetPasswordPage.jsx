import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post(`/auth/reset-password/${token}`, { password });
      toast.success(res.data.message || 'Password successfully reset!');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid or expired reset token.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-24 pb-16 text-white relative">
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-neutral-950 border border-[#E10600]/40 p-8 sm:p-10 shadow-[0_0_40px_rgba(225,6,0,0.3)]">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-black border border-[#E10600]/40 flex items-center justify-center text-[#E10600] mx-auto mb-4">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">
            SET NEW <span className="text-[#E10600]">PASSWORD</span>
          </h1>
          <p className="text-xs text-neutral-400 mt-1 uppercase tracking-wider">
            WH Designs Secure Authentication
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              New Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                required
                className="w-full pl-11 pr-11 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-[#E10600] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-[#E10600] text-white font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:bg-[#ff2620] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'UPDATING PASSWORD...' : 'UPDATE PASSWORD'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/login" className="text-xs text-neutral-400 hover:text-[#E10600] font-semibold">
            Return to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
