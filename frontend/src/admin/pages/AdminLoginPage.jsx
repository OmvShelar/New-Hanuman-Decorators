import { useEffect, useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Lock, Mail, ArrowLeft, Sparkles } from 'lucide-react';
import NHDLogo from '../../components/brand/NHDLogo';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/api';

export function AdminLoginPage() {
  const { login, admin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('owner@newhanumandecorators.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isLocalMode = adminApi.isLocalMode();

  useEffect(() => {
    if (admin) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [admin, navigate]);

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

  const handleStudioPreviewLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await login({ email: email || 'owner@newhanumandecorators.com', password: 'studio-preview' });
      showToast('Entered Studio CMS (Local Frontend Mode).');
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to enter Studio CMS.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#220611] flex items-center justify-center p-5 overflow-hidden">
      <Helmet>
        <title>Owner Admin Login | New Hanuman Decorators</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      {/* Blurred Stage Backdrop for Glassmorphism */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <img
          src="/uploads/real/real-crimson-arch-chandelier-stage.jpg"
          alt=""
          className="w-full h-full object-cover blur-xl scale-105"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#171514]/80 via-[#2F0817]/75 to-[#171514]/85" />
      <div className="pointer-events-none absolute -top-24 right-16 w-96 h-96 rounded-full bg-[#C5A15B]/25 blur-[130px]" />

      <div className="relative z-10 max-w-md w-full glass-ivory rounded-2xl p-8 sm:p-10 shadow-2xl space-y-6">
        <div className="text-center space-y-3">
          <NHDLogo tone="dark" size="md" className="justify-center" />
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#A98748] font-semibold pt-2">
            Owner Content Management System
          </p>
          <h1 className="font-display text-3xl text-[#4A1026]">Administrator Sign In</h1>
          {isLocalMode && (
            <div className="glass-pill-light inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] text-[#681C35] font-semibold">
              <Sparkles className="w-3 h-3 text-[#C5A15B]" />
              <span>Frontend Studio Mode Active</span>
            </div>
          )}
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-[#681C35]/10 border border-[#681C35] text-xs text-[#4A1026]">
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
                placeholder="owner@newhanumandecorators.com"
                className="w-full bg-white/75 border border-[#C5A15B]/45 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4A1026]"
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
                required={!isLocalMode}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isLocalMode ? 'Optional in Frontend Studio Mode' : '••••••••'}
                className="w-full bg-white/75 border border-[#C5A15B]/45 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#4A1026]"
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
            className="w-full bg-[#4A1026] text-[#E8D7B5] py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#681C35] transition-colors disabled:opacity-60"
          >
            {loading ? 'Signing In...' : 'Sign In to CMS'}
          </button>

          {isLocalMode && (
            <button
              type="button"
              onClick={handleStudioPreviewLogin}
              disabled={loading}
              className="w-full border border-[#C5A15B] bg-white/60 text-[#4A1026] py-3 rounded-full text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E8D7B5]/50 transition-colors"
            >
              One-Click Studio Preview Entry
            </button>
          )}
        </form>

        <div className="pt-4 border-t border-[#C5A15B]/30 text-center">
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
