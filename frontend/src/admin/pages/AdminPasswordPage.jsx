import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { adminApi } from '../../services/api';
import { useToast } from '../../context/ToastContext';

export default function AdminPasswordPage() {
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      return showToast('New password must be at least 8 characters.', 'error');
    }
    if (newPassword !== confirmPassword) {
      return showToast('New passwords do not match.', 'error');
    }
    setSaving(true);
    try {
      await adminApi.changePassword({ currentPassword, newPassword });
      showToast('Owner password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full bg-[#F8F5EF] border border-[#E8D7B5] px-4 py-3 text-sm focus:outline-none focus:border-[#4A1026]';

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#A98748] font-semibold">
          Account Security
        </p>
        <h1 className="font-display text-3xl text-[#4A1026]">Change Password</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#FDFBF7] border border-[#E8D7B5] p-6 space-y-4">
        <div>
          <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
            Current Password
          </label>
          <input
            type="password"
            required
            className={inputClass}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
            New Password (min 8 characters)
          </label>
          <input
            type="password"
            required
            className={inputClass}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#4A1026] mb-1">
            Confirm New Password
          </label>
          <input
            type="password"
            required
            className={inputClass}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#4A1026] text-[#E8D7B5] px-6 py-3 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#681C35]"
        >
          <KeyRound className="w-4 h-4 text-[#C5A15B]" />
          <span>{saving ? 'Updating...' : 'Update Password'}</span>
        </button>
      </form>
    </div>
  );
}
