import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowRight, Layers } from 'lucide-react';
import RippleButton from '../components/RippleButton.jsx';
import GlassCard from '../components/GlassCard.jsx';

const Login = () => {
  const { loginUser } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear errors when typing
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
    
    // Quick validation checks
    const valErrors = {};
    if (!formData.email) valErrors.email = 'Email is required';
    if (!formData.password) valErrors.password = 'Password is required';
    
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      triggerShake();
      addToast('Please fill in all required fields', 'error');
      return;
    }

    setLoading(true);
    const result = await loginUser(formData.email, formData.password);
    
    if (result.success) {
      addToast('Successfully logged in!', 'success');
      navigate('/dashboard');
    } else {
      setErrors(result.errors || {});
      triggerShake();
      addToast(result.message || 'Login failed', 'error');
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
        <div className="flex flex-col items-center mb-8">
          <div className="p-3.5 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-600/30 mb-3">
            <Layers className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Welcome Back
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5">
            Simplify your productivity workflow
          </p>
        </div>

        <GlassCard hover={false} className="border-zinc-200/5 bg-[var(--bg-glass)] shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[var(--text-secondary)] peer-focus:text-indigo-500">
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
                  <span>Sign In</span>
                  <LogIn className="w-4 h-4" />
                </>
              )}
            </RippleButton>
          </form>

          {/* Prompt footer */}
          <div className="mt-8 text-center text-sm text-[var(--text-secondary)]">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-bold text-indigo-500 hover:text-indigo-400 inline-flex items-center gap-1 group"
            >
              <span>Sign Up</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default Login;
export { Login };
