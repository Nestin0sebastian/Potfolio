import React from 'react';
import { motion } from 'framer-motion';
import { User, Sparkles, GraduationCap, Code, ShieldCheck, Target, HeartHandshake } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const storyCards = [
    {
      icon: User,
      title: "Who I Am",
      badge: "Background",
      text: "Passionate MERN Stack Developer and BCA student based in Ernakulam, Kerala. Dedicated to creating high-performance, visual, and user-centric web applications.",
      highlight: "Ernakulam, India"
    },
    {
      icon: Code,
      title: "9 Months Intensive Bootcamp",
      badge: "Brototype Training",
      text: "Completed 9 months of full-stack engineering at Brototype. Built 2 major production projects and 2 mini apps mastering React, Node.js, Express, and MongoDB.",
      highlight: "2 Major + 2 Mini Projects"
    },
    {
      icon: GraduationCap,
      title: "Academic Pursuits",
      badge: "De Paul Institute",
      text: "Currently studying Bachelor of Computer Applications (BCA Hons) at De Paul Institute of Science & Technology. Completed Higher Secondary in Bio-Maths with 84.5%.",
      highlight: "Data Structures & Networks"
    },
    {
      icon: ShieldCheck,
      title: "Cybersecurity Basics",
      badge: "Cisco Certified",
      text: "Earned Introduction to Cybersecurity certification from Cisco Networking Academy. I focus on security-first authentication, role access control, and HTTPS integrity.",
      highlight: "Cisco Networking Academy"
    },
    {
      icon: HeartHandshake,
      title: "Bootcamp Lead Coordinator",
      badge: "Leadership & Teamwork",
      text: "Appointed Communication Coordinator during Brototype bootcamp. Facilitated peer discussions, coordinated technical presentations, and led feedback workflows.",
      highlight: "Peer Coordination"
    },
    {
      icon: Target,
      title: "Career Goals",
      badge: "Engineering Aspirations",
      text: "Seeking software engineering opportunities at progressive tech organizations where I can engineer impactful applications and solve challenging problems.",
      highlight: "Continuous Learning"
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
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
            <span>Visual Storytelling</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Behind the <span className="blue-text-gradient">Code</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed"
          >
            An inside view of my full-stack training, academic studies, leadership roles, and technical drive.
          </motion.p>
        </div>

        {/* Story Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {storyCards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-3xl p-7 border border-white/10 flex flex-col justify-between group relative overflow-hidden bg-white/5 backdrop-blur-3xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              >
                {/* Background Hover Blue Accent */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#3B82F6]/10 rounded-full blur-3xl group-hover:bg-[#3B82F6]/25 transition-all duration-500 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  {/* Card Header */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA] group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-[#60A5FA] text-xs font-mono font-semibold border border-white/10">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Body */}
                  <h3 className="font-heading text-xl font-bold text-white group-hover:text-[#60A5FA] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {card.text}
                  </p>
                </div>

                {/* Highlight Footer */}
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60 relative z-10">
                  <span>Focus</span>
                  <span className="text-[#3B82F6] font-bold">{card.highlight}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
