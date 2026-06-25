import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import api from '../utils/api.js';
import { 
  User, 
  Lock, 
  Settings, 
  Activity, 
  ShieldCheck, 
  Save, 
  RefreshCw,
  Sun,
  Moon
} from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { SkeletonListRow } from '../components/SkeletonLoader.jsx';

const Profile = () => {
  const { user, updateProfile, reloadUser } = useAuth();
  const { addToast } = useToast();
  const { theme, toggleTheme } = useTheme();

  // Profile Form States
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    avatar: user?.avatar || '',
    theme: user?.theme || 'dark'
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  // Password Form States
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: ''
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [savingPassword, setSavingPassword] = useState(false);
  const [strength, setStrength] = useState({ score: 0, label: '', color: 'bg-zinc-700' });

  // Activity Logs States
  const [logs, setLogs] = useState([]);
  const [logsLoading, setLogsLoading] = useState(true);

  // Load Activity Logs
  const fetchActivityLogs = async () => {
    try {
      setLogsLoading(true);
      const res = await api.get('/api/users/activity');
      setLogs(res.data.logs);
    } catch (err) {
      console.error(err);
      addToast('Failed to fetch activity logs', 'error');
    } finally {
      setLogsLoading(false);
    }
  };

  useEffect(() => {
    fetchActivityLogs();
  }, []);

  // Synchronize strength score
  useEffect(() => {
    const pw = passwordForm.newPassword;
    if (!pw) {
      setStrength({ score: 0, label: '', color: 'bg-zinc-700' });
      return;
    }

    let score = 0;
    if (pw.length >= 6) score += 1;
    if (/[A-Z]/.test(pw)) score += 1;
    if (/[0-9]/.test(pw)) score += 1;

    let label = 'Weak';
    let color = 'bg-rose-500';

    if (score === 2) {
      label = 'Medium';
      color = 'bg-amber-500';
    } else if (score === 3) {
      label = 'Strong';
      color = 'bg-emerald-500';
    }

    setStrength({ score, label, color });
  }, [passwordForm.newPassword]);

  // Handle Profile Submit
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileErrors({});

    if (!profileForm.name.trim()) {
      setProfileErrors({ name: 'Name is required' });
      return;
    }

    setSavingProfile(true);
    const result = await updateProfile({
      name: profileForm.name,
      avatar: profileForm.avatar,
      theme: profileForm.theme
    });

    if (result.success) {
      addToast('Profile updated successfully!', 'success');
      reloadUser(); // Sync auth context
      fetchActivityLogs(); // Refresh logs
    } else {
      setProfileErrors(result.errors || {});
      addToast(result.message || 'Profile update failed', 'error');
    }
    setSavingProfile(false);
  };

  // Handle Password Submit
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordErrors({});

    const valErrors = {};
    if (!passwordForm.oldPassword) valErrors.oldPassword = 'Current password is required';
    if (!passwordForm.newPassword) valErrors.newPassword = 'New password is required';

    if (passwordForm.newPassword && passwordForm.newPassword.length < 6) {
      valErrors.newPassword = 'New password must be at least 6 characters';
    } else if (passwordForm.newPassword && strength.score < 3) {
      valErrors.newPassword = 'New password must include uppercase and numbers';
    }

    if (Object.keys(valErrors).length > 0) {
      setPasswordErrors(valErrors);
      addToast('Please satisfy password criteria', 'error');
      return;
    }

    setSavingPassword(true);
    const result = await updateProfile({
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword
    });

    if (result.success) {
      addToast('Password changed successfully!', 'success');
      setPasswordForm({ oldPassword: '', newPassword: '' });
      fetchActivityLogs(); // Refresh logs
    } else {
      setPasswordErrors(result.errors || {});
      addToast(result.message || 'Password update failed', 'error');
    }
    setSavingPassword(false);
  };

  // Generate randomized avatar seeds
  const generateNewAvatar = () => {
    const randomSeed = Math.random().toString(36).substring(2, 9);
    const newAvatar = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(randomSeed)}&backgroundColor=4f46e5&textColor=ffffff`;
    setProfileForm({ ...profileForm, avatar: newAvatar });
  };

  // Handle Theme Selection Changes
  const handleThemeOptionChange = (selectedTheme) => {
    setProfileForm({ ...profileForm, theme: selectedTheme });
    // Side effect triggers theme Context immediately
    if (selectedTheme !== theme) {
      toggleTheme();
    }
  };

  return (
    <div className="space-y-6">
      {/* Grid of Profile forms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile Details Edit Card */}
        <GlassCard hover={false} className="border-zinc-200/5 bg-[var(--bg-glass)]">
          <h3 className="font-extrabold text-md flex items-center gap-2 mb-6">
            <User className="w-4.5 h-4.5 text-indigo-500" />
            <span>Profile Information</span>
          </h3>

          <form onSubmit={handleProfileSubmit} className="space-y-5">
            {/* Avatar customization */}
            <div className="flex items-center gap-4 py-2">
              <img
                src={profileForm.avatar || 'https://api.dicebear.com/7.x/initials/svg?seed=U'}
                alt={user?.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500/25 shadow-lg"
              />
              <div>
                <span className="text-xs text-[var(--text-secondary)] font-semibold block mb-1">Avatar Graphics</span>
                <RippleButton
                  type="button"
                  onClick={generateNewAvatar}
                  className="px-3.5 py-1.5 bg-white/5 border border-zinc-200/5 hover:bg-white/10 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Generate Avatar</span>
                </RippleButton>
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className={`block w-full px-4 py-2.5 text-sm rounded-xl glass-input ${
                  profileErrors.name ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                }`}
              />
              {profileErrors.name && (
                <span className="text-xs text-rose-500 font-semibold block mt-1">
                  {profileErrors.name}
                </span>
              )}
            </div>

            {/* Readonly Email */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="block w-full px-4 py-2.5 text-sm rounded-xl glass-input opacity-50 cursor-not-allowed"
              />
              <span className="text-[10px] text-zinc-500 font-semibold block mt-1.5">
                Emails are uniquely bound and cannot be changed.
              </span>
            </div>

            {/* Theme Preference Selection */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                Dashboard Theme Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleThemeOptionChange('dark')}
                  className={`flex items-center justify-center gap-2 py-2.5 border rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    profileForm.theme === 'dark'
                      ? 'bg-indigo-600/15 border-indigo-500 text-indigo-400 font-extrabold'
                      : 'bg-white/3 border-zinc-200/5 text-[var(--text-secondary)] hover:bg-white/5'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                  <span>Dark Theme</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleThemeOptionChange('light')}
                  className={`flex items-center justify-center gap-2 py-2.5 border rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    profileForm.theme === 'light'
                      ? 'bg-indigo-600/15 border-indigo-500 text-indigo-600 font-extrabold'
                      : 'bg-white/3 border-zinc-200/5 text-[var(--text-secondary)] hover:bg-white/5'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                  <span>Light Theme</span>
                </button>
              </div>
            </div>

            {/* Save Button */}
            <RippleButton
              type="submit"
              disabled={savingProfile}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-600/10 ml-auto"
            >
              {savingProfile ? (
                <div className="w-4.5 h-4.5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Info</span>
                </>
              )}
            </RippleButton>
          </form>
        </GlassCard>

        {/* Password Reset Card */}
        <GlassCard hover={false} className="border-zinc-200/5 bg-[var(--bg-glass)]">
          <h3 className="font-extrabold text-md flex items-center gap-2 mb-6">
            <Lock className="w-4.5 h-4.5 text-indigo-500" />
            <span>Security Settings</span>
          </h3>

          <form onSubmit={handlePasswordSubmit} className="space-y-5">
            {/* Old Password */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                Current Password
              </label>
              <input
                type="password"
                name="oldPassword"
                placeholder="Enter current password"
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                className={`block w-full px-4 py-2.5 text-sm rounded-xl glass-input ${
                  passwordErrors.oldPassword ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                }`}
              />
              {passwordErrors.oldPassword && (
                <span className="text-xs text-rose-500 font-semibold block mt-1">
                  {passwordErrors.oldPassword}
                </span>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                New Password
              </label>
              <input
                type="password"
                name="newPassword"
                placeholder="Enter strong new password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                className={`block w-full px-4 py-2.5 text-sm rounded-xl glass-input ${
                  passwordErrors.newPassword ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                }`}
              />
              {passwordErrors.newPassword && (
                <span className="text-xs text-rose-500 font-semibold block mt-1">
                  {passwordErrors.newPassword}
                </span>
              )}
            </div>

            {/* Real-time indicator details */}
            {passwordForm.newPassword && (
              <div className="px-1 space-y-1.5">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-[var(--text-secondary)]">Password Strength</span>
                  <span className={
                    strength.score === 1 ? 'text-rose-500' :
                    strength.score === 2 ? 'text-amber-500' : 'text-emerald-500'
                  }>
                    {strength.label}
                  </span>
                </div>
                <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden bg-zinc-800">
                  <div className={`h-full transition-all duration-500 ${strength.color} ${
                    strength.score >= 1 ? 'w-1/3' : 'w-0'
                  }`} />
                  <div className={`h-full transition-all duration-500 ${strength.color} ${
                    strength.score >= 2 ? 'w-1/3' : 'w-0'
                  }`} />
                  <div className={`h-full transition-all duration-500 ${strength.color} ${
                    strength.score >= 3 ? 'w-1/3' : 'w-0'
                  }`} />
                </div>
                {strength.score < 3 && (
                  <span className="text-[10px] text-[var(--text-secondary)] leading-none block">
                    Must contain at least 6 characters, one uppercase letter, and one number.
                  </span>
                )}
              </div>
            )}

            {/* Save Password button */}
            <RippleButton
              type="submit"
              disabled={savingPassword}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-600/10 ml-auto"
            >
              {savingPassword ? (
                <div className="w-4.5 h-4.5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Update Password</span>
                </>
              )}
            </RippleButton>
          </form>
        </GlassCard>

      </div>

      {/* Full Activity logs history list */}
      <GlassCard hover={false} className="border-zinc-200/5 bg-[var(--bg-glass)]">
        <h3 className="font-extrabold text-md flex items-center gap-2 mb-6">
          <Activity className="w-4.5 h-4.5 text-indigo-500" />
          <span>Security Audit Trails</span>
        </h3>

        {logsLoading ? (
          <div className="space-y-4">
            <SkeletonListRow />
            <SkeletonListRow />
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-8 text-[var(--text-secondary)] text-sm">
            No activity logs found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-200/5 text-[var(--text-secondary)] font-extrabold uppercase tracking-wider">
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Event Category</th>
                  <th className="py-3 px-4">Details</th>
                  <th className="py-3 px-4">Client IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/5 font-medium">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-white/1 flex-row">
                    <td className="py-3.5 px-4 text-[var(--text-primary)]">
                      {new Date(log.createdAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: true
                      })}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        log.action === 'LOGIN' || log.action === 'REGISTER'
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : log.action === 'CREATE_TASK' || log.action === 'COMPLETE_TASK'
                          ? 'bg-indigo-500/10 text-indigo-500'
                          : log.action === 'DELETE_TASK'
                          ? 'bg-rose-500/10 text-rose-500'
                          : 'bg-zinc-800 text-[var(--text-secondary)]'
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[var(--text-secondary)]">
                      {log.details}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-500 font-mono">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default Profile;
export { Profile };
