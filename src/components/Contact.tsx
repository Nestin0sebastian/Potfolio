import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const contactItems = [
    {
      icon: Mail,
      label: 'Email Direct',
      value: PERSONAL_INFO.contact.email,
      href: `mailto:${PERSONAL_INFO.contact.email}`
    },
    {
      icon: Phone,
      label: 'Phone Contact',
      value: PERSONAL_INFO.contact.phone,
      href: `tel:${PERSONAL_INFO.contact.phone}`
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PERSONAL_INFO.contact.location,
      href: '#'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Nestin Sebastian',
      href: PERSONAL_INFO.contact.linkedin
    }
  ];

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card border-[#3B82F6]/30 text-xs font-mono text-[#60A5FA] bg-[#0B1226]/80"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Initiate Collaboration</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Let's Build <span className="blue-text-gradient">Together</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed"
          >
            Open for software engineering roles, full-stack web projects, and technical collaborations.
          </motion.p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6 relative overflow-hidden bg-white/5 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#3B82F6]/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="font-heading text-2xl font-bold text-white">
                Contact Details
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Reach out directly via email, phone, or LinkedIn. I answer inquiries within 24 hours.
              </p>

              <div className="space-y-4 pt-2">
                {contactItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#3B82F6]/50 hover:bg-white/10 transition-all group"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-[#3B82F6]/20 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA] group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-white/50 font-semibold">
                          {item.label}
                        </div>
                        <div className="text-sm font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                          {item.value}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Glass Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-[#3B82F6]/30 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-[#0B1226]/80 backdrop-blur-3xl">
              <h3 className="font-heading text-2xl font-bold text-white mb-6">
                Send a Message
              </h3>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-[#3B82F6]/20 border border-[#3B82F6]/40 flex items-center space-x-3 text-[#60A5FA] text-xs font-mono font-bold"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#3B82F6] shrink-0" />
                  <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono font-semibold text-white/80 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nestin Sebastian"
                    className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm font-sans bg-white/5 border-white/10"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono font-semibold text-white/80 block">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nestin005@gmail.com"
                    className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm font-sans bg-white/5 border-white/10"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono font-semibold text-white/80 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Nestin, I'd like to discuss a project opportunity..."
                    className="w-full px-4 py-3.5 rounded-2xl glass-input text-sm font-sans resize-none bg-white/5 border-white/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white font-semibold text-sm flex items-center justify-center space-x-2 hover:from-[#2563EB] hover:to-[#1D4ED8] transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-[1.02] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
