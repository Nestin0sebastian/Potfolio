import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, Sparkles, Code2, Award, Terminal, Layers, Box, Orbit, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { DownloadResumeButton } from './DownloadResumeButton';

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const projectsEl = document.querySelector('#projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Animated Floating Objects (Glass Cubes, Spheres & Rings) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Floating Glass Cube Top Right */}
        <motion.div
          animate={{
            y: [-10, 15, -10],
            rotate: [0, 10, -5, 0],
          }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="absolute top-1/4 right-[12%] w-24 h-24 rounded-3xl glass-card border border-[#3B82F6]/30 bg-white/5 backdrop-blur-2xl shadow-[0_0_40px_rgba(59,130,246,0.15)] flex items-center justify-center text-[#60A5FA]/40 hidden lg:flex"
        >
          <Box className="w-10 h-10" />
        </motion.div>

        {/* Floating Glass Sphere Bottom Left */}
        <motion.div
          animate={{
            y: [15, -15, 15],
            rotate: [0, -12, 10, 0],
          }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/4 left-[8%] w-28 h-28 rounded-full glass-card border border-[#60A5FA]/20 bg-white/5 backdrop-blur-3xl shadow-[0_0_50px_rgba(96,165,250,0.15)] flex items-center justify-center text-[#3B82F6]/40 hidden lg:flex"
        >
          <Orbit className="w-12 h-12" />
        </motion.div>

        {/* Abstract Glowing Blue Energy Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#3B82F6]/10 rounded-full animate-pulse pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] border border-[#60A5FA]/5 rounded-full pointer-events-none" />
      </div>

      {/* Social Icons Floating Vertically on Left */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
        className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-30 flex-col space-y-4"
      >
        <div className="glass-panel p-2 rounded-full flex flex-col space-y-3 border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] bg-[#0B1226]/80 backdrop-blur-2xl">
          <a
            href={PERSONAL_INFO.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full text-white/60 hover:text-[#60A5FA] hover:bg-white/10 transition-all duration-300"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full text-white/60 hover:text-[#60A5FA] hover:bg-white/10 transition-all duration-300"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.contact.email}`}
            className="p-2.5 rounded-full text-white/60 hover:text-[#60A5FA] hover:bg-white/10 transition-all duration-300"
            aria-label="Email Direct"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#3B82F6] to-transparent mx-auto opacity-50" />
      </motion.div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border-[#3B82F6]/30 text-xs font-mono text-[#60A5FA] bg-[#0B1226]/80 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#3B82F6] animate-pulse" />
              <span>Available for Web Development Opportunities</span>
            </motion.div>

            {/* Tagline & Name */}
            <div className="space-y-4">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#60A5FA] font-semibold"
              >
                {PERSONAL_INFO.heroTagline}
              </motion.h2>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-white leading-tight"
              >
                Nestin <span className="blue-text-gradient">Sebastian</span>
              </motion.h1>

              {/* Typewriter Rotator */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="h-10 sm:h-12 flex items-center justify-center lg:justify-start font-mono text-lg sm:text-2xl text-[#60A5FA] font-bold"
              >
                <span className="text-white/40 mr-3">&gt;</span>
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="border-b-2 border-[#3B82F6] pb-0.5"
                >
                  {PERSONAL_INFO.roles[roleIndex]}
                </motion.span>
              </motion.div>
            </div>

            {/* Short Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              {PERSONAL_INFO.shortBio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="group relative inline-flex items-center space-x-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white font-semibold text-sm hover:from-[#2563EB] hover:to-[#1D4ED8] transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-105"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-300" />
              </a>

              <DownloadResumeButton variant="hero" />
            </motion.div>

          </div>

          {/* Right Floating Developer Glass Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative w-full max-w-md animate-float"
            >
              {/* Glass Card Container */}
              <div className="glass-panel rounded-3xl p-7 sm:p-8 border border-[#3B82F6]/30 space-y-6 relative z-10 overflow-hidden bg-[#0B1226]/80 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                
                {/* Top Code Fragment Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <Code2 className="w-5 h-5 text-[#3B82F6]" />
                    <span className="font-mono text-xs text-white/60 font-semibold">developer.config.ts</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#3B82F6]/20 text-[#60A5FA] border border-[#3B82F6]/30 font-mono text-[10px] font-bold">
                    v2.4 Active
                  </span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 pt-1">
                  {PERSONAL_INFO.stats.map((stat, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                      <div className="font-heading text-2xl font-bold text-white blue-text-gradient">
                        {stat.value}
                      </div>
                      <div className="text-xs text-white/60 leading-tight font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Developer Code Snippet */}
                <div className="p-4 rounded-2xl bg-[#111827] text-white border border-white/10 font-mono text-xs space-y-1.5 shadow-inner">
                  <div className="text-white/40">// Engineering luxury web apps</div>
                  <div><span className="text-[#3B82F6]">const</span> stack = [<span className="text-[#60A5FA]">'React'</span>, <span className="text-[#60A5FA]">'Node'</span>, <span className="text-[#60A5FA]">'MongoDB'</span>];</div>
                  <div><span className="text-[#3B82F6]">const</span> location = <span className="text-[#60A5FA]">'Ernakulam, Kerala'</span>;</div>
                </div>

                {/* Footer Badge */}
                <div className="flex items-center space-x-3 pt-2">
                  <div className="w-9 h-9 rounded-2xl bg-[#3B82F6]/20 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA]">
                    <Award className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-xs">
                    <div className="text-white font-bold">Brototype Alum & BCA Scholar</div>
                    <div className="text-white/60">De Paul Institute of Science & Technology</div>
                  </div>
                </div>
              </div>

              {/* Ambient Glow behind card */}
              <div className="absolute -inset-4 bg-[#3B82F6]/20 rounded-3xl blur-3xl pointer-events-none -z-10 animate-pulse" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
