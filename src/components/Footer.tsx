import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 pt-16 pb-12 overflow-hidden border-t border-white/10 bg-[#050816]">
      {/* Top Animated Electric Blue Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent shadow-[0_0_10px_#3B82F6]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-12">
          
          {/* Brand Monogram */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl glass-card border border-[#3B82F6]/40 flex items-center justify-center font-heading font-bold text-white text-sm bg-[#0B1226]">
              NS<span className="text-[#3B82F6]">.</span>
            </div>
            <div>
              <div className="font-heading font-bold text-white text-base">
                Nestin Sebastian
              </div>
              <div className="text-xs font-mono text-white/60">
                Crafting Digital Experiences
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-4">
            <a
              href={PERSONAL_INFO.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-card text-white/60 hover:text-[#60A5FA] hover:border-[#3B82F6]/50 transition-all bg-white/5 border-white/10"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-card text-white/60 hover:text-[#60A5FA] hover:border-[#3B82F6]/50 transition-all bg-white/5 border-white/10"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.contact.email}`}
              className="p-3 rounded-full glass-card text-white/60 hover:text-[#60A5FA] hover:border-[#3B82F6]/50 transition-all bg-white/5 border-white/10"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-2 px-5 py-2.5 rounded-full glass-card text-xs font-mono font-semibold text-white hover:border-[#3B82F6] transition-all bg-white/5 border-white/10 shadow-sm"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#3B82F6] group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-white/50 gap-4 font-medium">
          <div>
            © {new Date().getFullYear()} Nestin Sebastian. Designed & Developed with React 19 & Tailwind.
          </div>
          <div className="text-[#60A5FA] font-semibold">
            Ernakulam, Kerala • India
          </div>
        </div>
      </div>
    </footer>
  );
};
