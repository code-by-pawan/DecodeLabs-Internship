import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiCheck, FiSave } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import Input from '../components/Input';
import Button from '../components/Button';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar || 'avatar-1');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user.name,
      email: user.email,
    },
  });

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
    const updatePayload = {
      name: data.name,
      avatar: selectedAvatar,
    };

    if (data.newPassword) {
      updatePayload.password = data.newPassword;
    }

    const result = await updateProfile(updatePayload);
    setSubmitting(false);

    if (result.success) {
      toast.success('Profile updated successfully!');
      // Clear password field
      setValue('newPassword', '');
    } else {
      toast.error(result.error || 'Failed to update profile');
    }
  };

  const getAvatarGradient = (avatarId) => {
    const found = avatars.find((av) => av.id === avatarId);
    return found ? found.gradient : 'from-primary-500 to-indigo-500';
  };

  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-350">
          User Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Manage your personal details, secure keys, and profile custom layout settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* User Card */}
        <GlassCard className="flex flex-col sm:flex-row items-center gap-6 p-6" hoverable={false}>
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${getAvatarGradient(selectedAvatar)} flex items-center justify-center text-3xl text-white font-bold shadow-md`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20">
              Role: {user.role}
            </span>
          </div>
        </GlassCard>

        {/* Edit Form */}
        <GlassCard className="p-6 md:p-8" hoverable={false}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
            {/* General Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                icon={FiUser}
                required
                error={errors.name}
                {...register('name', { required: 'Name is required' })}
              />

              <Input
                label="Email (Uneditable)"
                icon={FiMail}
                disabled
                className="opacity-60 cursor-not-allowed"
                {...register('email')}
              />
            </div>

            {/* Avatar Select */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-650 dark:text-slate-400">
                Select Profile Avatar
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
                      <div className="absolute inset-0 bg-black/25 rounded-xl flex items-center justify-center text-white">
                        <FiCheck className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Password edit */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-5 mt-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                Change Password (Optional)
              </h3>
              <Input
                label="New Password"
                placeholder="Leave blank to keep current password"
                type="password"
                icon={FiLock}
                error={errors.newPassword}
                {...register('newPassword', {
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
              />
            </div>

            {/* Save Action */}
            <Button type="submit" variant="primary" className="w-full gap-2 shadow-lg" loading={submitting}>
              <FiSave className="w-4 h-4" />
              Save Account Preferences
            </Button>

          </form>
        </GlassCard>

      </div>
    </div>
  );
};

export default Profile;
