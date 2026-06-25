import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus, ArrowLeft, Layers } from 'lucide-react';
import RippleButton from '../components/RippleButton.jsx';
import GlassCard from '../components/GlassCard.jsx';

const Register = () => {
  const { registerUser } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  // Password strength states
  const [strength, setStrength] = useState({ score: 0, label: '', color: 'bg-zinc-700' });

  // Update password strength indicator
  useEffect(() => {
    const pw = formData.password;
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
  }, [formData.password]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const triggerShake = () => {
    setShouldShake(true);
    setTimeout(() => setShouldShake(false), 400);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const valErrors = {};
    if (!formData.name) valErrors.name = 'Name is required';
    if (!formData.email) valErrors.email = 'Email is required';
    if (!formData.password) valErrors.password = 'Password is required';

    if (formData.password && formData.password.length < 6) {
      valErrors.password = 'Password must be at least 6 characters';
    } else if (formData.password && strength.score < 3) {
      valErrors.password = 'Password must include uppercase letters and numbers';
    }

    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      triggerShake();
      addToast('Please satisfy all validation rules', 'error');
      return;
    }

    setLoading(true);
    const result = await registerUser(formData.name, formData.email, formData.password);

    if (result.success) {
      addToast('Account created successfully!', 'success');
      navigate('/dashboard');
    } else {
      setErrors(result.errors || {});
      triggerShake();
      addToast(result.message || 'Registration failed', 'error');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-mesh bg-[var(--bg-primary)]">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`w-full max-w-md ${shouldShake ? 'animate-shake' : ''}`}
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-3.5 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/30 mb-3">
            <Layers className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Create Account
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Build your personal productivity board
          </p>
        </div>

        <GlassCard hover={false} className="border-zinc-200/5 bg-[var(--bg-glass)] shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-secondary)]">
                <User className="w-5 h-5" />
              </div>
              <input
                id="name"
                type="text"
                name="name"
                placeholder=" "
                value={formData.name}
                onChange={handleChange}
                className={`block w-full pl-11 pr-4 pt-6 pb-2 text-sm rounded-xl glass-input ${
                  errors.name ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                } peer`}
              />
              <label
                htmlFor="name"
                className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-11 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-indigo-500"
              >
                Full Name
              </label>
              {errors.name && (
                <span className="text-xs text-rose-500 font-semibold block mt-1.5 ml-1">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-secondary)]">
                <Mail className="w-5 h-5" />
              </div>
              <input
                id="email"
                type="email"
                name="email"
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
                className={`block w-full pl-11 pr-4 pt-6 pb-2 text-sm rounded-xl glass-input ${
                  errors.email ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                } peer`}
              />
              <label
                htmlFor="email"
                className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-11 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-indigo-500"
              >
                Email Address
              </label>
              {errors.email && (
                <span className="text-xs text-rose-500 font-semibold block mt-1.5 ml-1">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-secondary)]">
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="password"
                type="password"
                name="password"
                placeholder=" "
                value={formData.password}
                onChange={handleChange}
                className={`block w-full pl-11 pr-4 pt-6 pb-2 text-sm rounded-xl glass-input ${
                  errors.password ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                } peer`}
              />
              <label
                htmlFor="password"
                className="absolute text-sm text-[var(--text-secondary)] duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-11 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-indigo-500"
              >
                Password
              </label>
              {errors.password && (
                <span className="text-xs text-rose-500 font-semibold block mt-1.5 ml-1">
                  {errors.password}
                </span>
              )}
            </div>

            {/* Password Strength Indicator */}
            {formData.password && (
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

            {/* Submit Button */}
            <RippleButton
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <UserPlus className="w-4 h-4" />
                </>
              )}
            </RippleButton>
          </form>

          {/* Prompt footer */}
          <div className="mt-8 text-center text-sm text-[var(--text-secondary)]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-indigo-500 hover:text-indigo-400 inline-flex items-center gap-1 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Sign In</span>
            </Link>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default Register;
export { Register };
