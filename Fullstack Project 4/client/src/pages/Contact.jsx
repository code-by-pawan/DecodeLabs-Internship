import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { FiSend, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import Input from '../components/Input';
import Button from '../components/Button';

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    toast.success('Your message has been sent! We will get back to you shortly.');
    reset();
  };

  const contactDetails = [
    { icon: FiMail, label: 'Email Us', val: 'support@auratasks.io' },
    { icon: FiPhone, label: 'Call Support', val: '+1 (555) 019-2834' },
    { icon: FiMapPin, label: 'HQ Location', val: 'San Francisco, CA' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-4">
      {/* Page Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-350">
          Get in Touch
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg">
          Have any questions? We love to chat. Reach out through our support channel below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Contact info cards */}
        <div className="md:col-span-2 space-y-4 flex flex-col justify-start">
          {contactDetails.map((det, i) => (
            <GlassCard key={i} className="p-5 flex items-center gap-4" hoverable={true}>
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500 flex-shrink-0">
                <det.icon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                  {det.label}
                </span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">{det.val}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Contact form card */}
        <div className="md:col-span-3">
          <GlassCard className="p-6 md:p-8" hoverable={false}>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-6">Send us a Message</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4.5">
              <Input
                label="Full Name"
                placeholder="Enter your name"
                required
                error={errors.name}
                {...register('name', { required: 'Name is required' })}
              />

              <Input
                label="Email Address"
                placeholder="Enter your email"
                type="email"
                required
                error={errors.email}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                    message: 'Please provide a valid email',
                  },
                })}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Tell us what you need help with..."
                  rows={4}
                  className={`w-full py-2.5 px-4 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border rounded-xl text-sm font-medium transition-all outline-none resize-none
                    ${
                      errors.message
                        ? 'border-red-400 dark:border-red-650 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                        : 'border-slate-200/80 dark:border-slate-800/80 focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/25'
                    }
                    text-slate-900 dark:text-white placeholder:text-slate-450 dark:placeholder:text-slate-600`}
                  {...register('message', { required: 'Message is required' })}
                />
                {errors.message && (
                  <span className="text-xs text-red-500 font-medium mt-0.5 animate-pulse-slow">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <Button type="submit" variant="primary" className="w-full gap-2 shadow-lg" loading={submitting}>
                <FiSend className="w-4 h-4" />
                Send Inquiry
              </Button>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Contact;
