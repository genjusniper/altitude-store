"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

export default function InteractiveJacketCard() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for fluid movement
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // Transform raw mouse values to rotation degrees (max 15 degrees)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  
  // Glare effect movement
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate relative mouse position (-0.5 to +0.5)
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    // Reset to center when mouse leaves
    x.set(0);
    y.set(0);
  };

  return (
    <div className="w-full aspect-[4/5] perspective-1000 flex items-center justify-center p-4 md:p-8">
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full max-w-sm rounded-2xl bg-gradient-to-b from-[#111] to-[#050505] border border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center cursor-crosshair overflow-hidden group"
      >
        {/* Dynamic Glare Effect */}
        <motion.div 
          className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-300"
          style={{
            background: "radial-gradient(circle at center, rgba(0, 255, 255, 0.8) 0%, transparent 60%)",
            left: glareX,
            top: glareY,
            transform: "translate(-50%, -50%)",
            width: "200%",
            height: "200%"
          }}
        />

        {/* Ambient Backlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,255,255,0.05),_transparent_70%)]" />

        {/* The Jacket Image */}
        <motion.div 
          style={{ translateZ: "50px" }} // Pushes the image forward in 3D space
          className="relative w-[80%] h-[80%] z-10"
        >
          <Image 
            src="/jacket_real_synced.png" 
            alt="Altitude Technical Jacket"
            fill
            className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
            priority
          />
        </motion.div>

        {/* HUD Elements at base depth */}
        <div className="absolute top-4 left-4 z-0 flex flex-col gap-1">
          <div className="w-8 h-px bg-neutral-600"></div>
          <span className="text-[9px] font-mono tracking-widest text-neutral-500">PROTOTYPE_01</span>
        </div>
        
        <div className="absolute bottom-4 right-4 z-0">
          <span className="text-[9px] font-mono tracking-widest text-cyan-500/50 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
            ACTIVE TRACKING
          </span>
        </div>
      </motion.div>
    </div>
  );
}
