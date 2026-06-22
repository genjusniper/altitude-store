"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltCard({ imageSrc, title, subtitle }: { imageSrc: string, title: string, subtitle: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: "1000px" }} className="w-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full aspect-[3/4] rounded-2xl bg-neutral-900 border border-neutral-800 cursor-crosshair group shadow-2xl"
      >
        <div style={{ transform: "translateZ(20px)" }} className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <img src={imageSrc} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        </div>
        
        {/* Hologram Text Layer */}
        <div style={{ transform: "translateZ(80px)" }} className="absolute bottom-6 left-6 pointer-events-none drop-shadow-2xl">
          <p className="text-altitude-accent font-mono text-xs mb-1 tracking-widest bg-black/50 px-2 py-1 inline-block rounded">{subtitle}</p>
          <h3 className="text-2xl font-bold uppercase tracking-wider text-white drop-shadow-[0_0_10px_rgba(0,0,0,1)] mt-2">{title}</h3>
        </div>
        
        {/* Holographic Glare Effect */}
        <motion.div 
          className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ transform: "translateZ(100px)" }}
        />
      </motion.div>
    </div>
  );
}
