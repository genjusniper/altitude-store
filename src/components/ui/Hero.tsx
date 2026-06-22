"use client";

import React from 'react';
import { ChevronRight, ShieldCheck, Zap, Droplet } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center px-6 md:px-20 pt-20 pb-10 bg-altitude-dark text-white overflow-hidden">
      {/* Abstract Grid Background with Olive tint */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3f4a3c33_1px,transparent_1px),linear-gradient(to_bottom,#3f4a3c33_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0"></div>

      <div className="relative z-10 max-w-4xl">
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-altitude-accent font-mono text-sm mb-4 tracking-widest uppercase"
        >
          Project: Gorpcore V1
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] mb-6"
        >
          ELEVATE YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-100 to-altitude-oliveLight">
            EVERYDAY.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed font-light"
        >
          Engineered for the peaks, refined for the streets. ALTITUDE blends high-performance outdoor utility with uncompromising urban aesthetics. Zero-waste pre-orders.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button className="flex items-center justify-center gap-2 bg-altitude-accent text-white px-8 py-4 rounded-full font-bold hover:bg-altitude-accentHover transition-all shadow-[0_0_20px_rgba(255,90,0,0.3)] hover:shadow-[0_0_30px_rgba(255,90,0,0.6)]">
            SECURE PRE-ORDER <ChevronRight size={18} />
          </button>
          <button className="flex items-center justify-center gap-2 bg-altitude-charcoal border border-neutral-700 text-white px-8 py-4 rounded-full font-medium hover:bg-neutral-800 transition-all">
            VIEW TECHNOLOGY
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-neutral-800"
        >
          <div className="flex flex-col gap-2">
            <Droplet className="text-altitude-oliveLight" size={24} />
            <h4 className="font-bold text-lg">Storm-Ready Shell</h4>
            <p className="text-sm text-neutral-500">Hydrophobic barrier that repels water instantly in harsh urban storms.</p>
          </div>
          <div className="flex flex-col gap-2">
            <Zap className="text-altitude-oliveLight" size={24} />
            <h4 className="font-bold text-lg">Articulated Precision</h4>
            <p className="text-sm text-neutral-500">Laser-cut seams designed to map human movement. Zero restriction.</p>
          </div>
          <div className="flex flex-col gap-2">
            <ShieldCheck className="text-altitude-oliveLight" size={24} />
            <h4 className="font-bold text-lg">Zero-Waste D2C</h4>
            <p className="text-sm text-neutral-500">Crafted on demand. Eliminating overproduction for honest pricing.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
