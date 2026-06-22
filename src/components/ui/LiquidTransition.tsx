"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LiquidTransition() {
  const [isPresent, setIsPresent] = useState(true);

  useEffect(() => {
    // Hide the liquid transition after 2 seconds
    const t = setTimeout(() => setIsPresent(false), 2000);
    return () => clearTimeout(t);
  }, []);

  if (!isPresent) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[999] bg-altitude-charcoal flex flex-col items-center justify-center pointer-events-none"
      initial={{ y: "0%" }}
      animate={{ y: "-100%" }}
      transition={{ 
        duration: 1.2, 
        ease: [0.76, 0, 0.24, 1], 
        delay: 0.8 
      }}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.5 }}
        className="text-altitude-accent text-4xl md:text-6xl font-bold tracking-[0.5em] uppercase"
      >
        ALTITUDE
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-4 text-neutral-500 font-mono text-xs tracking-widest uppercase"
      >
        System Initializing...
      </motion.div>
    </motion.div>
  );
}
