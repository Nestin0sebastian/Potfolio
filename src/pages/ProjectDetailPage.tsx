import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, Github, ExternalLink, CheckCircle2, ShieldAlert, Lightbulb, Layers, Code2 } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';

interface ProjectDetailPageProps {
  project: Project;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project]);

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#050816] text-white"
    >
      {/* Background ambient gradient lights */}
      <div className="fixed top-0 right-1/4 w-[600px] h-[600px] bg-[#3B82F6]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-[600px] h-[600px] bg-[#60A5FA]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Top Header Navigation */}
      <div className="sticky top-0 z-50 backdrop-blur-3xl bg-[#0B1226]/85 border-b border-white/10 py-4 px-6 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 text-xs font-mono font-semibold text-white/60 hover:text-[#60A5FA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </button>

          <span className="font-heading font-bold text-sm tracking-wider text-white hidden sm:inline-block">
            {project.title} — Product Case Study
          </span>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full glass-card text-white hover:text-[#60A5FA] transition-all bg-white/5 border-white/10"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Project Hero Banner */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-[#3B82F6]/20 border border-[#3B82F6]/40 text-[#60A5FA] text-xs font-mono font-bold">
              {project.category} Project
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs font-mono font-semibold">
              {project.type}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-white/70 leading-relaxed font-normal">
            {project.fullDescription}
          </p>

          {/* Banner Image Media */}
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden glass-card border border-white/10 my-8 shadow-2xl bg-[#0B1226]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* CTAs & Tech Stack */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 rounded-3xl glass-card border-white/10 bg-white/5 shadow-xl">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono font-semibold text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-5 py-3 rounded-2xl glass-card text-white hover:text-[#60A5FA] text-xs font-semibold transition-all bg-white/5 border-white/10"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-[#3B82F6] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Problem Statement & Engineering Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card rounded-3xl p-8 border border-white/10 bg-white/5 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white">
              The Problem Statement
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-8 border border-white/10 bg-white/5 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#3B82F6]/20 border border-[#3B82F6]/40 flex items-center justify-center text-[#60A5FA]">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white">
              The Engineering Solution
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white flex items-center space-x-3">
            <CheckCircle2 className="w-7 h-7 text-[#3B82F6]" />
            <span>Key Features & Functional Workflows</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.features.map((feat, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl glass-card border-white/10 bg-white/5 shadow-sm flex items-start space-x-3"
              >
                <span className="w-6 h-6 rounded-full bg-[#3B82F6]/20 text-[#60A5FA] flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-white/70 leading-relaxed font-medium">
                  {feat}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* System Architecture Details */}
        <div className="glass-card rounded-3xl p-8 border border-white/10 bg-white/5 shadow-xl space-y-6">
          <h2 className="text-2xl font-heading font-bold text-white flex items-center space-x-3">
            <Layers className="w-6 h-6 text-[#3B82F6]" />
            <span>Architecture & Development Process</span>
          </h2>

          <div className="space-y-3 font-mono text-xs">
            {project.architectureDetails.map((item, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-[#0B1226]/80 border border-white/10 text-white flex items-center space-x-3">
                <span className="text-[#3B82F6] font-bold">&gt;</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Challenges & Growth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold text-white flex items-center space-x-2">
              <Code2 className="w-5 h-5 text-amber-400" />
              <span>Technical Challenges Encountered</span>
            </h3>
            <ul className="space-y-3">
              {project.challenges.map((c, i) => (
                <li key={i} className="p-4 rounded-2xl glass-card border-white/10 bg-white/5 text-xs text-white/70 font-medium shadow-sm">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-heading font-bold text-white flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-[#3B82F6]" />
              <span>Key Learnings & Growth</span>
            </h3>
            <ul className="space-y-3">
              {project.learnings.map((l, i) => (
                <li key={i} className="p-4 rounded-2xl glass-card border-white/10 bg-white/5 text-xs text-white/70 font-medium shadow-sm">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Prev / Next Case Study Navigation */}
        <div className="pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button
            onClick={() => onSelectProject(prevProject)}
            className="p-6 rounded-3xl glass-card border border-white/10 bg-white/5 text-left space-y-2 group hover:border-[#3B82F6]/50 transition-all shadow-xl"
          >
            <div className="flex items-center space-x-2 text-xs font-mono font-semibold text-white/60 group-hover:text-[#60A5FA]">
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Case Study</span>
            </div>
            <div className="font-heading font-bold text-lg text-white group-hover:text-[#60A5FA]">
              {prevProject.title}
            </div>
          </button>

          <button
            onClick={() => onSelectProject(nextProject)}
            className="p-6 rounded-3xl glass-card border border-white/10 bg-white/5 text-right space-y-2 group hover:border-[#3B82F6]/50 transition-all shadow-xl"
          >
            <div className="flex items-center justify-end space-x-2 text-xs font-mono font-semibold text-white/60 group-hover:text-[#60A5FA]">
              <span>Next Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="font-heading font-bold text-lg text-white group-hover:text-[#60A5FA]">
              {nextProject.title}
            </div>
          </button>
        </div>

      </div>
    </motion.div>
  );
};
