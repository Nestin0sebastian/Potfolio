import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Award, MessageSquare, Cpu } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const certIconMap: Record<string, React.ElementType> = {
  'cisco-cybersecurity': ShieldCheck,
  'freecodecamp-js': Award,
  'brototype-coordinator': MessageSquare,
  'ai-workshop': Cpu,
};

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative z-10">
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
            <span>Verified Credentials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Certifications & <span className="blue-text-gradient">Recognitions</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed"
          >
            Verified industry certifications, leadership recognitions, and professional workshop credentials.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = certIconMap[cert.id] || Award;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-3xl p-7 border border-white/10 flex flex-col justify-between group relative overflow-hidden bg-white/5 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              >
                {/* Glow accent */}
                <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#3B82F6]/10 rounded-full blur-3xl group-hover:bg-[#3B82F6]/25 transition-all pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-[#3B82F6]/20 text-[#60A5FA] text-xs font-mono font-bold border border-[#3B82F6]/30">
                      {cert.credentialBadge}
                    </span>
                  </div>

                  {/* Title & Issuer */}
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                      {cert.title}
                    </h3>
                    <div className="text-xs font-mono text-[#3B82F6] font-bold mt-1">
                      Issued by {cert.issuer}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-white/70 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Skills Badges */}
                <div className="pt-6 mt-6 border-t border-white/10 relative z-10">
                  <div className="flex flex-wrap gap-2">
                    {cert.skillsLearned.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-xl bg-white/5 text-[11px] font-mono font-medium text-white/70 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
