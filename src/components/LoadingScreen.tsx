import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, CheckCircle2 } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  // Scene state: 1 (Ambient Dark), 2 (Terminal), 3 (SVG Monogram Draw), 4 (Morph/Shrink)
  const [scene, setScene] = useState<1 | 2 | 3 | 4>(1);
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    "Initializing Portfolio...",
    "Loading Components...",
    "Loading Animation Engine...",
    "Compiling React...",
    "Optimizing Experience...",
    "Rendering Interface..."
  ];

  useEffect(() => {
    // Scene 1 -> Scene 2 after 400ms
    const t1 = setTimeout(() => {
      setScene(2);
    }, 400);

    return () => clearTimeout(t1);
  }, []);

  // Control terminal log typing in Scene 2
  useEffect(() => {
    if (scene !== 2) return;

    const interval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev < logs.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          // Transition to Scene 3 (Monogram SVG Draw)
          setTimeout(() => setScene(3), 400);
          return prev;
        }
      });
    }, 280);

    return () => clearInterval(interval);
  }, [scene]);

  // Transition from Scene 3 (SVG Draw) to Scene 4 and completion
  useEffect(() => {
    if (scene === 3) {
      // Scene 3 lasts 1200ms for SVG line drawing + energy glow
      const t3 = setTimeout(() => {
        setScene(4);
        // Fade out and notify parent
        setTimeout(onComplete, 600);
      }, 1200);

      return () => clearTimeout(t3);
    }
  }, [scene, onComplete]);

  return (
    <AnimatePresence>
      {scene !== 4 && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816] text-white overflow-hidden"
        >
          {/* Scene 1 Ambient Background Glow & Floating Blue Particles */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute w-[650px] h-[650px] bg-[#3B82F6]/20 rounded-full blur-[120px] pointer-events-none"
          />

          {/* Floating Orbiting Star Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  opacity: Math.random() * 0.7 + 0.2,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.3, 0.9, 0.3],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + Math.random() * 3,
                  ease: 'easeInOut',
                }}
                className="absolute w-1.5 h-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_8px_#3B82F6]"
              />
            ))}
          </div>

          <div className="relative z-10 w-full max-w-lg px-6 flex flex-col items-center">
            
            {/* SCENE 2: Developer Terminal */}
            {scene === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="w-full rounded-3xl p-6 sm:p-7 glass-panel border border-[#3B82F6]/30 shadow-[0_0_50px_rgba(59,130,246,0.25)] backdrop-blur-3xl bg-[#0B1226]/80"
              >
                {/* Terminal Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#3B82F6]/80 inline-block" />
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-white/60">
                    <Terminal className="w-3.5 h-3.5 text-[#3B82F6]" />
                    <span>nestin-sebastian ~ midnight-os</span>
                  </div>
                </div>

                {/* Terminal Typing Logs */}
                <div className="space-y-3 font-mono text-xs sm:text-sm min-h-[170px] flex flex-col justify-end">
                  {logs.slice(0, logIndex + 1).map((log, idx) => {
                    const isLast = idx === logIndex;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center space-x-2.5"
                      >
                        {idx < logIndex ? (
                          <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                        ) : (
                          <span className="text-[#60A5FA] font-bold shrink-0">&gt;</span>
                        )}
                        <span className={idx < logIndex ? "text-white/60" : "text-white font-semibold"}>
                          {log}
                        </span>
                        {isLast && (
                          <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.6 }}
                            className="inline-block w-2 h-4 bg-[#3B82F6] ml-1"
                          />
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* SCENE 3: Monogram SVG Path Drawing Animation */}
            {scene === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center space-y-6"
              >
                {/* SVG Monogram Emblem Container */}
                <div className="relative flex items-center justify-center w-32 h-32 rounded-3xl glass-panel border border-[#3B82F6]/50 blue-glow bg-[#0B1226]/90 p-4">
                  
                  {/* Custom SVG Monogram with Path Drawing Animation */}
                  <svg
                    viewBox="0 0 100 100"
                    className="w-20 h-20 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {/* Letter 'N' Path */}
                    <motion.path
                      d="M20,80 L20,20 L50,80 L50,20"
                      stroke="#3B82F6"
                      strokeWidth="6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                    />
                    {/* Letter 'S' Path */}
                    <motion.path
                      d="M80,25 C80,25 60,18 60,35 C60,52 80,48 80,65 C80,82 55,75 55,75"
                      stroke="#60A5FA"
                      strokeWidth="6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                    />
                    {/* Dot Accent */}
                    <motion.circle
                      cx="84"
                      cy="75"
                      r="4"
                      fill="#3B82F6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.9 }}
                    />
                  </svg>

                  {/* Pulsing Outer Energy Rings */}
                  <div className="absolute inset-0 rounded-3xl border border-[#3B82F6]/40 animate-ping opacity-25 pointer-events-none" />
                  <div className="absolute -inset-2 rounded-[28px] border border-[#60A5FA]/20 animate-pulse pointer-events-none" />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center space-y-1"
                >
                  <div className="font-heading text-lg font-bold text-white tracking-widest uppercase">
                    Nestin Sebastian
                  </div>
                  <div className="font-mono text-xs text-[#60A5FA] tracking-widest uppercase font-semibold">
                    Midnight Luxury Architecture
                  </div>
                </motion.div>
              </motion.div>
            )}

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
