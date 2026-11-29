import { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Lock, Mail, ArrowLeft } from 'lucide-react';
import NHDLogo from '../../components/brand/NHDLogo';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';

export function AdminLoginPage() {
  const { login, admin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (admin) {
    navigate('/admin/dashboard', { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login({ email, password });
      showToast('Welcome back to New Hanuman Decorators CMS.');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2F0817] flex items-center justify-center p-5">
      <Helmet>
        <title>Owner Admin Login | New Hanuman Decorators</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="max-w-md w-full bg-[#F8F5EF] border border-[#C5A15B] p-8 sm:p-10 shadow-2xl space-y-7">
        <div className="text-center space-y-3">
          <NHDLogo tone="dark" size="md" className="justify-center" />
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A98748] font-semibold pt-2">
            Owner Content Management System
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Administrator Sign In</h1>
        </div>

        {error && (
          <div className="p-3 bg-[#681C35]/10 border border-[#681C35] text-xs text-[#4A1026]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A1026] mb-1.5">
              Owner Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#A98748] absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@domain.com"
                className="w-full bg-[#FDFBF7] border border-[#E8D7B5] pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4A1026]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] font-semibold text-[#4A1026] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#A98748] absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#FDFBF7] border border-[#E8D7B5] pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4A1026]"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Link
              to="/admin/forgot-password"
              className="text-xs text-[#681C35] hover:text-[#4A1026] underline"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#4A1026] text-[#E8D7B5] py-3.5 text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#681C35] transition-colors disabled:opacity-60"
          >
            {loading ? 'Signing In...' : 'Sign In to CMS'}
          </button>
        </form>

        <div className="pt-4 border-t border-[#E8D7B5] text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#681C35] hover:text-[#4A1026]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminApi.forgotPassword({ email });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2F0817] flex items-center justify-center p-5">
      <div className="max-w-md w-full bg-[#F8F5EF] border border-[#C5A15B] p-8 space-y-5">
        <h1 className="font-display text-3xl text-[#4A1026]">Reset Owner Password</h1>
        {submitted ? (
          <p className="text-sm text-[#171514]/80">
            If your administrator email is registered, a password reset link has been sent to your
            verified inbox.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-[#171514]/70">
              Enter your registered owner email address to receive a secure reset link.
            </p>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Owner email address"
              className="w-full bg-[#FDFBF7] border border-[#E8D7B5] px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4A1026] text-[#E8D7B5] py-3 text-xs uppercase tracking-[0.2em] font-semibold"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}
        <Link to="/admin/login" className="block text-xs text-[#681C35] underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export function AdminResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 8) return setError('Password must be at least 8 characters.');
    if (password !== confirm) return setError('Passwords do not match.');
    try {
      await adminApi.resetPassword(token, { password });
      showToast('Password updated. You can now access the CMS.');
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#2F0817] flex items-center justify-center p-5">
      <div className="max-w-md w-full bg-[#F8F5EF] border border-[#C5A15B] p-8 space-y-5">
        <h1 className="font-display text-3xl text-[#4A1026]">Set New Password</h1>
        {error && <p className="text-xs text-[#681C35]">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            required
            placeholder="New password (min 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#FDFBF7] border border-[#E8D7B5] px-4 py-3 text-sm"
          />
          <input
            type="password"
            required
            placeholder="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="w-full bg-[#FDFBF7] border border-[#E8D7B5] px-4 py-3 text-sm"
          />
          <button
            type="submit"
            className="w-full bg-[#4A1026] text-[#E8D7B5] py-3 text-xs uppercase tracking-[0.2em] font-semibold"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
