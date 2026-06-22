"use client";

import { useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md p-6 bg-altitude-charcoal border border-altitude-oliveLight rounded-2xl flex flex-col items-center justify-center text-center shadow-[0_0_30px_rgba(63,74,60,0.3)]"
      >
        <CheckCircle2 className="w-12 h-12 text-altitude-accent mb-4" />
        <h3 className="text-lg font-bold text-white mb-2">ACCESS GRANTED</h3>
        <p className="text-sm text-neutral-400">You are on the priority list. Watch your inbox closely.</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full max-w-md"
    >
      <h3 className="text-2xl font-bold mb-2 text-white">SECURE YOUR DROP</h3>
      <p className="text-neutral-400 text-sm mb-6">Batch 001 is strictly limited to 100 units worldwide. Join the priority waitlist to get notified 24 hours before public release.</p>
      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
          <input 
            type="email" 
            placeholder="Enter your email address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-altitude-dark border border-neutral-700 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-altitude-accent transition-colors focus:ring-1 focus:ring-altitude-accent"
          />
        </div>
        <button 
          type="submit"
          className="bg-altitude-olive text-white px-6 rounded-xl font-bold hover:bg-altitude-oliveLight transition-colors flex items-center justify-center shadow-lg"
        >
          JOIN <ArrowRight size={18} className="ml-2" />
        </button>
      </form>
    </motion.div>
  );
}
