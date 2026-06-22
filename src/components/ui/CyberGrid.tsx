"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function CyberGrid() {
  const { scrollY } = useScroll();
  // Transform the scroll position into a subtle Y movement for parallax
  const y = useTransform(scrollY, [0, 2000], [0, 250]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      style={{ y }}
      className="fixed inset-[-50%] z-[-1] pointer-events-none opacity-[0.15]"
    >
      {/* The actual grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff5a00_1px,transparent_1px),linear-gradient(to_bottom,#ff5a00_1px,transparent_1px)] bg-[size:80px_80px]" />
      
      {/* Radial gradient mask to fade out the grid at the edges and focus on the center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0a_70%)]" />
    </motion.div>
  );
}
