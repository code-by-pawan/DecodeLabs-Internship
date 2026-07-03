import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import Input from '../components/Input';
import Button from '../components/Button';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // Show toast if redirected due to expired token
  useEffect(() => {
    if (searchParams.get('expired') === 'true') {
      toast.error('Session expired. Please login again.');
    }
  }, [searchParams]);

  const onSubmit = async (data) => {
    setSubmitting(true);
    const result = await login(data.email, data.password);
    setSubmitting(false);

    if (result.success) {
      toast.success('Logged in successfully!');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Invalid credentials');
    }
  };

  // Quick fill helper
  const quickFill = (email, password) => {
    setValue('email', email);
    setValue('password', password);
    toast.success(`Filled demo details for ${email.split('@')[0]}`);
  };

  return (
    <div className="w-full max-w-md">
      <GlassCard className="p-8 shadow-xl" hoverable={false}>
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Sign In to Aura</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">Enter your credentials to enter your workspace.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4.5">
          <Input
            label="Email Address"
            placeholder="name@company.com"
            type="email"
            icon={FiMail}
            required
            error={errors.email}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                message: 'Please enter a valid email address',
              },
            })}
          />

          <Input
            label="Password"
            placeholder="••••••••"
            type="password"
            icon={FiLock}
            required
            error={errors.password}
            {...register('password', {
              required: 'Password is required',
              minlength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
          />

          <Button type="submit" variant="primary" className="w-full gap-2 mt-2 shadow-lg" loading={submitting}>
            <FiLogIn className="w-4 h-4" />
            Sign In
          </Button>
        </form>

        {/* Separator */}
        <div className="relative my-6 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
          </div>
          <span className="relative px-3 bg-white/0 dark:bg-slate-900/0 text-[10px] uppercase font-bold text-slate-400 tracking-wider backdrop-blur-md">
            Demo Credentials
          </span>
        </div>

        {/* Demo buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => quickFill('admin@auratasks.io', 'admin123')}
            className="py-2.5 px-3 rounded-xl border border-primary-500/20 hover:border-primary-500 bg-primary-500/5 hover:bg-primary-500/10 text-xs font-semibold text-primary-650 dark:text-primary-400 transition-all text-center"
          >
            Fill Demo Admin
          </button>
          <button
            type="button"
            onClick={() => quickFill('user@auratasks.io', 'user123')}
            className="py-2.5 px-3 rounded-xl border border-indigo-500/20 hover:border-indigo-500 bg-indigo-500/5 hover:bg-indigo-500/10 text-xs font-semibold text-indigo-650 dark:text-indigo-400 transition-all text-center"
          >
            Fill Demo User
          </button>
        </div>

        {/* Footer Link */}
        <div className="text-center mt-6">
          <p className="text-xs text-slate-500 dark:text-slate-450">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
              Create an account
            </Link>
          </p>
        </div>

      </GlassCard>
    </div>
  );
};

export default LoginPage;
