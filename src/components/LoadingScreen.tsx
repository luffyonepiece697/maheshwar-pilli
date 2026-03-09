import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("Initializing Neural Links...");

  const messages = [
    "Initializing Neural Links...",
    "Loading Backend Modules...",
    "Syncing Microservices...",
    "Booting Future OS...",
    "Establishing Secure Connection...",
    "Initializing Developer Interface..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    const msgInterval = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(msgInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 overflow-hidden">
      {/* Particle Background Simulation (Simplified for CSS) */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -100],
              opacity: [0, 1, 0],
              scale: [1, 1.5, 1]
            }}
            transition={{ 
              duration: Math.random() * 3 + 2, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4 font-mono uppercase">
          MAHESHWAR PILLI
        </h1>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mx-auto mb-4">
          <motion.div 
            className="h-full bg-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase animate-pulse">
          {message}
        </p>
      </motion.div>

      <div className="absolute bottom-10 left-10 text-white/20 font-mono text-[10px] uppercase tracking-[0.3em]">
        System Version 2.0.24 // GRIET CS // TCS SE
      </div>
    </div>
  );
};
