import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, Github, ExternalLink, Eye, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'All' | 'Major' | 'Mini'>('All');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-card border-[#3B82F6]/30 text-xs font-mono text-[#60A5FA] bg-[#0B1226]/80"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Product Showcase</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Featured <span className="blue-text-gradient">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-base sm:text-lg leading-relaxed"
          >
            Full-stack web applications engineered with React, Node.js, Express, and MongoDB.
          </motion.p>

          {/* Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center p-1.5 rounded-full glass-card border-white/10 bg-[#0B1226]/80 shadow-lg mt-4 space-x-1"
          >
            {(['All', 'Major', 'Mini'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2 rounded-full text-xs font-mono font-semibold transition-all duration-300 ${
                  filter === tab
                    ? 'bg-[#3B82F6] text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab === 'All' ? 'All Projects' : `${tab} Projects`}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="glass-card rounded-3xl border border-white/10 overflow-hidden flex flex-col group relative bg-white/5 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:border-[#3B82F6]/50"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-[16/9] overflow-hidden bg-[#0B1226]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
                />
                
                {/* Gradient Dark Mask Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent" />

                {/* Category Badge Top Left */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3.5 py-1.5 rounded-full glass-panel border-[#3B82F6]/40 text-[#60A5FA] font-mono text-xs font-semibold shadow-lg bg-[#0B1226]/80 backdrop-blur-2xl">
                    {project.category} Project • {project.type}
                  </span>
                </div>

                {/* Quick View Button Top Right */}
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="p-2.5 rounded-full glass-panel text-white hover:text-[#60A5FA] transition-all shadow-lg bg-[#0B1226]/80 border-white/10"
                    aria-label="View Project Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Title */}
                  <h3
                    onClick={() => onSelectProject(project)}
                    className="font-heading text-2xl font-bold text-white group-hover:text-[#60A5FA] transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-[#3B82F6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-white/70 leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-1.5 pt-2">
                    {project.features.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-2 text-xs text-white/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span className="line-clamp-1 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 pt-4 border-t border-white/10">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/80 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 pt-2">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="flex-1 py-3.5 px-4 rounded-2xl bg-[#3B82F6] text-white font-semibold text-xs flex items-center justify-center space-x-2 hover:bg-[#2563EB] transition-colors shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Case Study Details</span>
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl glass-card text-white hover:text-[#60A5FA] hover:border-[#3B82F6]/50 transition-colors bg-white/5 border-white/10"
                        aria-label="View Code on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl glass-card text-white hover:text-[#60A5FA] hover:border-[#3B82F6]/50 transition-colors bg-white/5 border-white/10"
                        aria-label="View Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
