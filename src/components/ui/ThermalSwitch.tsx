"use client";
import { useState, useEffect } from "react";
import { Radar } from "lucide-react";

export default function ThermalSwitch() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active) {
      document.documentElement.style.filter = "invert(1) sepia(1) saturate(5) hue-rotate(175deg)";
    } else {
      document.documentElement.style.filter = "none";
    }
    return () => { document.documentElement.style.filter = "none"; };
  }, [active]);

  return (
    <button 
      onClick={() => setActive(!active)}
      className={`fixed bottom-6 left-6 z-[100] flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md transition-all duration-300 ${
        active 
          ? "bg-red-500/20 border-red-500 text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.5)] scale-105" 
          : "bg-neutral-900/80 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600"
      }`}
    >
      <Radar className={`w-4 h-4 ${active ? "animate-spin text-red-500" : ""}`} />
      <span className="font-mono text-xs font-bold tracking-widest uppercase">
        {active ? "Thermal: ON" : "Thermal Vision"}
      </span>
    </button>
  );
}
