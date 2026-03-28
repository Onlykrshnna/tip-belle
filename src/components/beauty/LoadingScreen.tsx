import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2400;
    const interval = 30;
    const step = 100 / (duration / interval);
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(p + step, 100);
      });
    }, interval);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(onComplete, 500);
      return () => clearTimeout(t);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-background via-cream to-background"
    >
      {/* Soft glow blob */}
      <div className="absolute w-72 h-72 rounded-full bg-primary/15 blur-[100px] pointer-events-none" />

      {/* Tiny sparkles */}
      <div className="absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-rose-gold animate-sparkle pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-accent animate-sparkle pointer-events-none" style={{ animationDelay: "0.8s" }} />
      <div className="absolute top-1/2 right-1/4 w-1 h-1 rounded-full bg-primary animate-sparkle pointer-events-none" style={{ animationDelay: "1.5s" }} />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-wide mb-2"
      >
        Artistry by Tanya
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8"
      >
        Press on nails 💅
      </motion.p>

      {/* Loading bar */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.8 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="w-48 h-[3px] rounded-full bg-border overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-rose-gold transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </motion.div>
    </motion.div>
  );
};

const LoadingWrapper = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen onComplete={() => setLoading(false)} />}</AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </>
  );
};

export default LoadingWrapper;
