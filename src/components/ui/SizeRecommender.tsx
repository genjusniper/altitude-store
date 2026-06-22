"use client";

import { useState } from "react";
import { Ruler, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function SizeRecommender() {
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const calculateSize = () => {
    const h = parseInt(height);
    const w = parseInt(weight);

    if (!h || !w) return;

    let size = "M";
    if (h < 165 && w < 60) size = "S";
    else if (h >= 165 && h <= 175 && w >= 60 && w <= 75) size = "M";
    else if ((h > 175 && h <= 185) || (w > 75 && w <= 85)) size = "L";
    else if (h > 185 || w > 85) size = "XL";

    setRecommendation(size);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-altitude-charcoal border border-neutral-800 rounded-2xl p-6 w-full max-w-md shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 text-altitude-oliveLight">
        <Activity size={100} />
      </div>
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold flex items-center gap-2 mb-2 text-white">
          <Ruler size={20} className="text-altitude-accent" />
          AI Sizing Calculator
        </h3>
        <p className="text-sm text-neutral-400 mb-6">Input your metrics. Let our algorithm find your perfect fit.</p>

        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="text-xs text-altitude-oliveLight uppercase tracking-widest mb-1 block font-bold">Height (cm)</label>
            <input 
              type="number" 
              placeholder="170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full bg-altitude-dark border border-neutral-700 rounded-lg p-3 text-white focus:outline-none focus:border-altitude-accent focus:ring-1 focus:ring-altitude-accent transition-all"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-altitude-oliveLight uppercase tracking-widest mb-1 block font-bold">Weight (kg)</label>
            <input 
              type="number" 
              placeholder="65"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-altitude-dark border border-neutral-700 rounded-lg p-3 text-white focus:outline-none focus:border-altitude-accent focus:ring-1 focus:ring-altitude-accent transition-all"
            />
          </div>
        </div>

        <button 
          onClick={calculateSize}
          className="w-full py-3 bg-altitude-olive hover:bg-altitude-oliveLight text-white font-bold rounded-lg transition-colors mb-4"
        >
          CALCULATE
        </button>

        {recommendation && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-altitude-accent/10 border border-altitude-accent/30 rounded-lg flex justify-between items-center"
          >
            <span className="text-sm text-altitude-accent font-medium">Recommended Size</span>
            <span className="text-3xl font-extrabold text-altitude-accent drop-shadow-[0_0_10px_rgba(255,90,0,0.5)]">{recommendation}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
