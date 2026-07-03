import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import Input from '../components/Input';
import Button from '../components/Button';

const RegisterPage = () => {
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState('avatar-1');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const avatars = [
    { id: 'avatar-1', gradient: 'from-pink-500 to-rose-500' },
    { id: 'avatar-2', gradient: 'from-purple-500 to-indigo-500' },
    { id: 'avatar-3', gradient: 'from-blue-500 to-sky-500' },
    { id: 'avatar-4', gradient: 'from-teal-500 to-emerald-500' },
    { id: 'avatar-5', gradient: 'from-amber-500 to-orange-500' },
    { id: 'avatar-6', gradient: 'from-fuchsia-500 to-purple-500' },
    { id: 'avatar-7', gradient: 'from-violet-500 to-purple-500' },
    { id: 'avatar-8', gradient: 'from-cyan-500 to-blue-500' },
  ];

  const onSubmit = async (data) => {
    setSubmitting(true);
    const result = await authRegister(data.name, data.email, data.password, selectedAvatar);
    setSubmitting(false);

    if (result.success) {
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Registration failed');
    }
  };

  return (
    <div className="w-full max-w-md">
      <GlassCard className="p-8 shadow-xl" hoverable={false}>
        
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Create Account</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">Sign up to start planning tasks in style.</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            icon={FiUser}
            required
            error={errors.name}
            {...register('name', { required: 'Name is required' })}
          />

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
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
          />

          {/* Avatar Choice Grid */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-650 dark:text-slate-400">
              Select Avatar Profile
            </span>
            <div className="grid grid-cols-8 gap-2">
              {avatars.map((av) => (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => setSelectedAvatar(av.id)}
                  className={`aspect-square rounded-xl bg-gradient-to-tr ${av.gradient} relative flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm`}
                >
                  {selectedAvatar === av.id && (
                    <div className="absolute inset-0 bg-black/20 rounded-xl flex items-center justify-center text-white">
                      <FiCheck className="w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full gap-2 mt-4 shadow-lg" loading={submitting}>
            Create Profile
          </Button>
        </form>

        {/* Footer Link */}
        <div className="text-center mt-6">
          <p className="text-xs text-slate-500 dark:text-slate-450">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
              Sign In
            </Link>
          </p>
        </div>

      </GlassCard>
    </div>
  );
};

export default RegisterPage;
