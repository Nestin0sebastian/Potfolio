import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code2, Terminal, Cpu, Binary, Coffee, Atom, Layout, Palette, Network, Server, Layers, Database, Flame, GitBranch, FileCode, Figma, Send } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Terminal,
  Cpu,
  Binary,
  Coffee,
  Atom,
  Layout,
  Palette,
  Network,
  Server,
  Layers,
  Database,
  Flame,
  GitBranch,
  FileCode,
  Figma,
  Send,
};

// Premium Pill Label Mapper
const getPremiumPill = (categoryName: string): string => {
  if (categoryName.toLowerCase().includes('programming')) return 'Languages & Logic';
  if (categoryName.toLowerCase().includes('web')) return 'Frontend Stack';
  if (categoryName.toLowerCase().includes('tools')) return 'Developer Tools';
  return 'Core Stack';
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-[40px]">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card border-[#3B82F6]/30 text-xs font-mono text-[#60A5FA] bg-[#0B1226]/80"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Engineering Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-heading font-extrabold text-white tracking-tight"
          >
            Skills & <span className="blue-text-gradient">Technologies</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            Curated programming languages, web technologies, and software development tools.
          </motion.p>
        </div>

        {/* Category Skill Groups */}
        <div className="space-y-[80px]">
          {SKILL_CATEGORIES.map((catGroup, groupIdx) => {
            const premiumPill = getPremiumPill(catGroup.category);

            return (
              <motion.div
                key={catGroup.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: groupIdx * 0.15 }}
                className="space-y-6"
              >
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/10 relative">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-2">
                      {catGroup.category}
                    </h3>
                    <div className="h-[2px] w-28 bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-transparent rounded-full mb-2.5" />
                    <p className="text-xs sm:text-sm text-white/60">
                      {catGroup.description}
                    </p>
                  </div>

                  {/* Premium Category Pill */}
                  <span className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/40 text-[#60A5FA] text-xs font-mono font-bold shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                    ✦ {premiumPill}
                  </span>
                </div>

                {/* Cards Container — Centered Flex-Grid */}
                <div className="flex flex-wrap justify-center gap-[24px]">
                  {catGroup.skills.map((skill, skillIdx) => {
                    const Icon = iconMap[skill.iconName] || Code2;
                    const floatDuration = 3.5 + (skillIdx % 3) * 0.8;
                    const floatDelay = (skillIdx % 4) * 0.3;

                    return (
                      <motion.div
                        key={skill.name}
                        whileHover={{
                          y: -8,
                          scale: 1.03,
                          boxShadow: '0 20px 50px rgba(59, 130, 246, 0.35)',
                          borderColor: 'rgba(59, 130, 246, 0.5)',
                        }}
                        transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                        className="w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[290px] flex-grow max-w-[360px] h-[260px] rounded-[28px] p-6 border border-white/10 flex flex-col items-center justify-between text-center group relative overflow-hidden bg-white/5 backdrop-blur-[24px] shadow-xl cursor-pointer"
                      >
                        {/* Moving Glass Reflection Sheen */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                        {/* Top Ambient Glow Edge */}
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Floating Icon Container */}
                        <motion.div
                          animate={{
                            y: [-5, 5, -5],
                            rotate: [-1.5, 1.5, -1.5],
                          }}
                          transition={{
                            repeat: Infinity,
                            duration: floatDuration,
                            delay: floatDelay,
                            ease: 'easeInOut',
                          }}
                          className="w-16 h-16 rounded-2xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA] group-hover:bg-[#3B82F6] group-hover:text-white group-hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all duration-400 mt-2"
                        >
                          <Icon className="w-7 h-7" />
                        </motion.div>

                        {/* Skill Name */}
                        <div className="space-y-1 my-auto">
                          <h4 className="font-heading font-bold text-lg text-white group-hover:text-[#60A5FA] transition-colors">
                            {skill.name}
                          </h4>
                          <div className="text-xs font-mono text-white/50">
                            {skill.level} Proficiency
                          </div>
                        </div>

                        {/* Bottom Highlight Badge */}
                        <div className="w-full pt-3 border-t border-white/10 flex items-center justify-center">
                          <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 text-[#60A5FA] border border-white/10 font-semibold group-hover:border-[#3B82F6]/40 transition-colors">
                            {skill.highlight || 'Core Skill'}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
