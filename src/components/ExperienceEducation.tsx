import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, GraduationCap, Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export const ExperienceEducation: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative z-10">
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
            <span>Chronological Journey</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Experience & <span className="blue-text-gradient">Education</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed"
          >
            Milestone timeline of my 9-month Brototype bootcamp training, BCA degree, and academic background.
          </motion.p>
        </div>

        {/* Timeline Track */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#3B82F6] via-[#60A5FA] to-transparent -translate-x-1/2 shadow-[0_0_15px_#3B82F6]" />

          <div className="space-y-12">
            {TIMELINE.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot Indicator */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full glass-panel border border-[#3B82F6] flex items-center justify-center text-[#60A5FA] z-10 shadow-[0_0_20px_rgba(59,130,246,0.5)] bg-[#0B1226]">
                    {item.roleType === 'Experience & Training' ? (
                      <Briefcase className="w-4.5 h-4.5" />
                    ) : (
                      <GraduationCap className="w-4.5 h-4.5" />
                    )}
                  </div>

                  {/* Card Container */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0">
                    <div className="glass-card rounded-3xl p-7 border border-white/10 space-y-4 relative group bg-white/5 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                      
                      {/* Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#3B82F6]/20 text-[#60A5FA] text-xs font-mono font-bold border border-[#3B82F6]/30">
                          {item.badgeText}
                        </span>
                        <div className="flex items-center space-x-1.5 text-xs font-mono text-white/60 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-[#3B82F6]" />
                          <span>{item.period}</span>
                        </div>
                      </div>

                      {/* Title & Organization */}
                      <div>
                        <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                          {item.title}
                        </h3>
                        <div className="flex items-center space-x-2 text-sm text-[#60A5FA] font-bold mt-1">
                          <span>{item.organization}</span>
                          <span className="text-white/40">•</span>
                          <div className="flex items-center space-x-1 text-white/60 text-xs font-medium">
                            <MapPin className="w-3 h-3" />
                            <span>{item.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-white/70 leading-relaxed font-normal">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-2 pt-2 border-t border-white/10">
                        {item.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="flex items-start space-x-2 text-xs text-white/70 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
