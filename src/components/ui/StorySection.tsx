"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section className="py-32 px-6 md:px-20 bg-altitude-dark relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute left-6 md:left-20 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-altitude-olive to-transparent opacity-50"></div>

      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-altitude-accent font-mono text-sm mb-4 tracking-widest uppercase">Phase 01 // The Problem</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            THE CITY IS AS UNPREDICTABLE <br className="hidden md:block"/> AS THE MOUNTAINS.
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="ml-0 md:ml-24 mb-16"
        >
          <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl">
            Traditional outdoor gear looks ridiculous in the boardroom. High-fashion streetwear leaves you freezing in the rain. We refused to compromise between aesthetic dominance and technical utility.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="ml-0 md:ml-48"
        >
          <p className="text-altitude-oliveLight font-mono text-sm mb-4 tracking-widest uppercase">Phase 02 // The Solution</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            ENTER ALTITUDE.
          </h2>
          <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl border-l-2 border-altitude-accent pl-6">
            Crafting armors for the modern urbanite. By fusing laser-cut precision, military-grade Taslan Nylon, and an unapologetic cyberpunk aesthetic, we created a new category of apparel.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
