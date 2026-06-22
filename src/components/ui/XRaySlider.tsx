"use client";
import { useState, useRef, useEffect } from "react";
import { Maximize2 } from "lucide-react";

export default function XRaySlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percentage);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleDrag(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleDrag(e.touches[0].clientX);
  };

  // Allow clicking anywhere to jump the slider
  const handleClick = (e: React.MouseEvent) => {
    handleDrag(e.clientX);
  };

  return (
    <section className="px-6 md:px-20 py-24 bg-transparent border-t border-neutral-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center mb-12 text-center md:text-left">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-widest text-white">
              Material <span className="text-altitude-accent">X-Ray</span>
            </h2>
            <p className="text-neutral-400 max-w-2xl">
              Geser pembatas untuk membedah wujud luar dan melihat cetak biru (*blueprint*) dari kerangka pertahanan *multi-layer* kami.
            </p>
          </div>
        </div>

        {/* Slider Container */}
        <div 
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={onMouseMove}
          onTouchMove={onTouchMove}
          onClick={handleClick}
          className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-3xl overflow-hidden cursor-crosshair bg-black border border-neutral-800 shadow-2xl"
        >
          {/* Base Image (Blueprint/XRay) */}
          <div className="absolute inset-0 bg-[#0a192f] flex items-center justify-center overflow-hidden">
            <img 
              src="/jacket_blueprint_synced.png" 
              alt="X-Ray Blueprint" 
              className="w-full h-full object-cover mix-blend-screen opacity-80"
              draggable={false}
            />
            
            {/* Authentic Architectural Blueprint Grid Overlay (Subtle) */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,200,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,200,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            {/* Clean HTML Annotations overlaying the blueprint (No AI Gibberish) */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Annotation 1: Collar */}
                <div className="absolute top-[25%] left-[10%] flex items-center gap-2">
                    <div className="w-16 md:w-32 h-px bg-cyan-400/80"></div>
                    <div className="text-cyan-400 font-mono text-[10px] md:text-xs tracking-widest whitespace-nowrap bg-[#0a192f]/80 px-2 py-1 border border-cyan-500/30">
                        NECK_NODE // RFID NFC
                    </div>
                </div>

                {/* Annotation 2: Zipper */}
                <div className="absolute top-[50%] left-[5%] flex items-center gap-2">
                    <div className="w-20 md:w-40 h-px bg-cyan-400/80"></div>
                    <div className="text-cyan-400 font-mono text-[10px] md:text-xs tracking-widest whitespace-nowrap bg-[#0a192f]/80 px-2 py-1 border border-cyan-500/30">
                        YKK_VISLON // AQUAGUARD
                    </div>
                </div>

                {/* Annotation 3: Pocket */}
                <div className="absolute top-[65%] right-[5%] flex flex-row-reverse items-center gap-2">
                    <div className="w-12 md:w-24 h-px bg-cyan-400/80"></div>
                    <div className="text-cyan-400 font-mono text-[10px] md:text-xs tracking-widest whitespace-nowrap bg-[#0a192f]/80 px-2 py-1 border border-cyan-500/30 text-right">
                        CONCEALED // TACTICAL POUCH
                    </div>
                </div>

                {/* Annotation 4: Material */}
                <div className="absolute top-[20%] right-[10%] flex flex-row-reverse items-center gap-2">
                    <div className="w-16 md:w-28 h-px bg-cyan-400/80"></div>
                    <div className="text-cyan-400 font-mono text-[10px] md:text-xs tracking-widest whitespace-nowrap bg-[#0a192f]/80 px-2 py-1 border border-cyan-500/30 text-right">
                        3L TASLAN // 20k mm
                    </div>
                </div>
            </div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end items-end pointer-events-none">
              <div className="text-cyan-400/70 font-mono text-[10px] tracking-widest text-right space-y-1 mb-3">
                 <p>SCALE_1:1</p>
                 <p>TYPE_HARDSHELL</p>
                 <p>TOLERANCE_±0.05mm</p>
              </div>
              <p className="text-cyan-400 font-mono text-sm tracking-widest bg-[#0a192f]/80 border border-cyan-500/50 px-3 py-1 rounded shadow-[0_0_15px_rgba(34,211,238,0.2)]">TECH-PACK // CAD SCHEMATICS</p>
            </div>
          </div>

          {/* Top Image (Normal Jacket) with clip-path */}
          <div 
            className="absolute inset-0 bg-[#0a0a0a]"
            style={{ clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)` }}
          >
            <img 
              src="/jacket_real_synced.png" 
              alt="Normal Jacket" 
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start pointer-events-none">
              <p className="text-altitude-accent font-mono text-sm tracking-widest bg-black/80 border border-altitude-accent/50 px-3 py-1 rounded backdrop-blur-md">LAYER 01 // 3L NYLON SHELL</p>
            </div>
          </div>

          {/* Slider Line & Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-altitude-accent flex items-center justify-center shadow-[0_0_30px_rgba(255,90,0,1)] pointer-events-none"
            style={{ left: `${position}%`, transform: "translateX(-50%)" }}
          >
            <div className="w-10 h-10 rounded-full bg-altitude-accent border-4 border-black flex items-center justify-center shadow-[0_0_20px_rgba(255,90,0,0.5)]">
              <Maximize2 className="w-5 h-5 text-black rotate-45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
