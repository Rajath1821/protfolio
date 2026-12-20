import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', text: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ type: 'loading', text: 'Sending your message...' });

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    try {
      const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const emailjsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
        const result = await emailjs.send(
          emailjsServiceId,
          emailjsTemplateId,
          {
            from_name: payload.name,
            from_email: payload.email,
            subject: payload.subject,
            message: payload.message,
            to_email: PERSONAL_INFO.email,
          },
          { publicKey: emailjsPublicKey }
        );
        if (result.status !== 200) {
          throw new Error('Email service returned an unexpected response.');
        }
      } else if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: payload.name,
            email: payload.email,
            subject: payload.subject,
            message: payload.message,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to send message.');
        }
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${PERSONAL_INFO.email}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            _subject: `Portfolio Contact: ${payload.subject}`,
            message: payload.message,
            _template: 'table',
          }),
        });
        const data = await res.json();
        const isSuccess = res.ok && (data.success === true || data.success === 'true');
        if (!isSuccess) {
          throw new Error(data.message || 'Unable to deliver message through email service.');
        }
      }

      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err?.message ||
          `Could not send your message right now. You can reach me directly at ${PERSONAL_INFO.email}.`,
      });
    }
  };

  const contactItems = [
    {
      icon: User,
      label: 'Name',
      value: PERSONAL_INFO.fullName,
      href: null,
    },
    {
      icon: Mail,
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PERSONAL_INFO.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect!"
          subtitle="I'm always interested in connecting with people, exploring new opportunities, sharing ideas and learning about new technologies."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#3B82F6]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-white break-all">
                      {item.value}
                    </p>
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            {/* Social Links Card */}
            <div className="glass-card rounded-2xl p-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Profiles
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#3B82F6]/40 text-sm font-medium text-white transition-all"
                >
                  <Github className="w-4 h-4 text-[#3B82F6]" />
                  <span>GitHub</span>
                </a>

                {PERSONAL_INFO.linkedinUrl && (
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#8B5CF6]/40 text-sm font-medium text-white transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#8B5CF6]" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Glassmorphism Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]" />

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200 mb-2">
                    Full Name <span className="text-[#3B82F6]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl bg-[#080B12]/80 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all ${
                      errors.name ? 'border-red-500/70' : 'border-white/10 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200 mb-2">
                    Email Address <span className="text-[#3B82F6]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-[#080B12]/80 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all ${
                      errors.email ? 'border-red-500/70' : 'border-white/10 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200 mb-2">
                  Subject <span className="text-[#3B82F6]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Opportunity, collaboration, or inquiry"
                  className={`w-full px-4 py-3 rounded-xl bg-[#080B12]/80 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all ${
                    errors.subject ? 'border-red-500/70' : 'border-white/10 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200 mb-2">
                  Message <span className="text-[#3B82F6]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className={`w-full px-4 py-3 rounded-xl bg-[#080B12]/80 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 transition-all resize-y ${
                    errors.message ? 'border-red-500/70' : 'border-white/10 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-300"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white btn-gradient shadow-glow disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {status.type === 'loading' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
