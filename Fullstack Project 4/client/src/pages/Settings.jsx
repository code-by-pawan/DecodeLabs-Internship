import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { FiSun, FiMoon, FiBell, FiEye, FiDatabase, FiHelpCircle } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';

const Settings = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  // Mock Settings States
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(false);
  const [compactLayout, setCompactLayout] = useState(false);

  const saveSettings = () => {
    toast.success('System preferences saved successfully!');
  };

  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-350">
          Preferences
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Fine-tune theme layouts, alerts, and workflow configurations.
        </p>
      </div>

      <div className="space-y-6">
        {/* Appearance Settings */}
        <GlassCard className="p-6" hoverable={false}>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <FiSun className="w-4 h-4 text-primary-500" />
            Appearance Configuration
          </h2>
          <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-semibold text-slate-850 dark:text-slate-200">Light / Dark Theme</h3>
              <p className="text-[11px] text-slate-450 dark:text-slate-500 mt-0.5">Toggle overall visual color mode</p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900 transition-all flex items-center gap-2"
            >
              {isDark ? (
                <>
                  <FiSun className="w-3.5 h-3.5 text-amber-500" />
                  Light Mode
                </>
              ) : (
                <>
                  <FiMoon className="w-3.5 h-3.5 text-indigo-500" />
                  Dark Mode
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between py-3 pt-4">
            <div>
              <h3 className="text-xs font-semibold text-slate-855 dark:text-slate-200">Compact Card Layout</h3>
              <p className="text-[11px] text-slate-450 dark:text-slate-500 mt-0.5">Reduces spacing in backlog item grids</p>
            </div>
            <input
              type="checkbox"
              checked={compactLayout}
              onChange={(e) => setCompactLayout(e.target.checked)}
              className="w-10 h-5 rounded-full bg-slate-200 dark:bg-slate-800 checked:bg-primary-500 accent-primary-500 cursor-pointer transition-colors"
            />
          </div>
        </GlassCard>

        {/* Notifications Setting */}
        <GlassCard className="p-6" hoverable={false}>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <FiBell className="w-4 h-4 text-primary-500" />
            Alerts & Notifications
          </h2>
          <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-semibold text-slate-855 dark:text-slate-200">Email Updates</h3>
              <p className="text-[11px] text-slate-450 dark:text-slate-500 mt-0.5">Receive digests of assigned task completions</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-10 h-5 rounded-full bg-slate-200 dark:bg-slate-800 checked:bg-primary-500 accent-primary-500 cursor-pointer transition-colors"
            />
          </div>

          <div className="flex items-center justify-between py-3 pt-4">
            <div>
              <h3 className="text-xs font-semibold text-slate-855 dark:text-slate-200">Browser Push Alerts</h3>
              <p className="text-[11px] text-slate-450 dark:text-slate-500 mt-0.5">System push overlays for real-time task notifications</p>
            </div>
            <input
              type="checkbox"
              checked={pushNotifs}
              onChange={(e) => setPushNotifs(e.target.checked)}
              className="w-10 h-5 rounded-full bg-slate-200 dark:bg-slate-800 checked:bg-primary-500 accent-primary-500 cursor-pointer transition-colors"
            />
          </div>
        </GlassCard>

        {/* Save CTA */}
        <div className="flex justify-end gap-3">
          <Button onClick={saveSettings} variant="primary" className="shadow-lg">
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
