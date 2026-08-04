import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, CheckCircle2 } from 'lucide-react';

interface DownloadResumeButtonProps {
  className?: string;
  variant?: 'navbar' | 'hero' | 'footer' | 'default';
}

export const DownloadResumeButton: React.FC<DownloadResumeButtonProps> = ({
  className = '',
  variant = 'default',
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Determine click position for ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setRipples((prev) => [...prev, { id: Date.now(), x, y }]);

    setIsDownloading(true);

    // Micro-interaction timeline animation
    setTimeout(() => {
      setIsDownloading(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
      }, 2500);
    }, 400);
  };

  // Base styling per variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'navbar':
        return 'px-5 py-2.5 text-xs font-semibold rounded-full bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white hover:from-[#2563EB] hover:to-[#1D4ED8] shadow-[0_0_20px_rgba(59,130,246,0.4)]';
      case 'hero':
        return 'px-8 py-4 rounded-full glass-card text-white font-semibold text-sm hover:border-[#3B82F6] bg-white/5 border-white/10';
      case 'footer':
        return 'px-5 py-2.5 rounded-full glass-card text-xs font-mono font-semibold text-white hover:border-[#3B82F6] bg-white/5 border-white/10 shadow-sm';
      default:
        return 'px-6 py-3.5 rounded-full bg-[#3B82F6] text-white text-xs font-semibold shadow-[0_0_20px_rgba(59,130,246,0.4)]';
    }
  };

  return (
    <a
      href="/Nestin_Sebastian_Resume.pdf"
      download="Nestin_Sebastian_Resume.pdf"
      onClick={handleDownload}
      className={`group relative inline-flex items-center justify-center space-x-2 overflow-hidden select-none cursor-pointer transition-all duration-300 ${getVariantStyles()} ${className}`}
    >
      {/* Ripple Animation Element */}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: ripple.x - 20,
            top: ripple.y - 20,
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: 'rgba(96, 165, 250, 0.5)',
            pointerEvents: 'none',
          }}
          onAnimationComplete={() => {
            setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
          }}
        />
      ))}

      {/* Button Content with AnimatePresence */}
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.span
            key="success"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center space-x-2 text-[#60A5FA] font-bold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#60A5FA]" />
            <span>Downloaded!</span>
          </motion.span>
        ) : (
          <motion.span
            key="normal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center space-x-2 relative z-10"
          >
            <motion.div
              animate={
                isDownloading
                  ? { y: [0, 8, 0], scale: [1, 1.2, 1] }
                  : { y: 0 }
              }
              transition={{ duration: 0.4 }}
            >
              <Download className="w-4 h-4 text-[#60A5FA] group-hover:-translate-y-0.5 transition-transform duration-300" />
            </motion.div>
            <span>Download Resume</span>
          </motion.span>
        )}
      </AnimatePresence>

      {/* Glowing Border Reflection Expansion on Active */}
      <motion.div
        animate={
          isDownloading || isSuccess
            ? { opacity: 1, scale: 1.05 }
            : { opacity: 0, scale: 1 }
        }
        className="absolute inset-0 rounded-full border border-[#3B82F6] shadow-[0_0_30px_rgba(59,130,246,0.6)] pointer-events-none"
      />
    </a>
  );
};
