"use client";
import { motion } from "framer-motion";

export default function SoldOutProtocol({ imageSrc, title }: { imageSrc: string, title: string }) {
  return (
    <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border-2 border-red-900/50 group cursor-not-allowed">
      <img src={imageSrc} alt={title} className="absolute inset-0 w-full h-full object-cover filter grayscale sepia-[0.2] contrast-150 opacity-40" />
      
      {/* Static Noise Overlay */}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />
      
      {/* Severe Glitch Animation */}
      <motion.div
        animate={{ x: [-3, 3, -4, 2, 0], y: [2, -2, 1, -1, 0] }}
        transition={{ repeat: Infinity, duration: 0.15, repeatType: "mirror" }}
        className="absolute inset-0 bg-red-600/10 mix-blend-color-dodge pointer-events-none"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-[1px]">
        <motion.div 
          animate={{ opacity: [1, 0.2, 1, 0.8, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="border border-red-600 bg-red-900/30 px-4 py-2 flex items-center justify-center gap-3 backdrop-blur-md"
        >
          <span className="w-3 h-3 bg-red-500 rounded-full animate-ping" />
          <span className="text-red-500 font-mono font-bold tracking-widest text-xl drop-shadow-[0_0_10px_rgba(239,68,68,1)]">ASSET DEPLETED</span>
        </motion.div>
        
        <p className="text-red-500/50 font-mono text-xs mt-4 tracking-widest uppercase">
          Access Restricted // {title}
        </p>
      </div>
    </div>
  );
}
