"use client";
import { useEffect, useRef, useState } from "react";
import { CloudRain } from "lucide-react";

export default function WeatherSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray: any[] = [];
    const numberOfParticles = 150; // Heavy rain

    class Particle {
      x: number;
      y: number;
      speedY: number;
      speedX: number;
      size: number;
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speedY = Math.random() * 20 + 15; // Fast falling speed
        this.speedX = Math.random() * 4 - 2; // Slight wind
        this.size = Math.random() * 1.5 + 0.5;
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y > canvas.height) {
          this.y = 0;
          this.x = Math.random() * canvas.width;
        }
      }
      draw() {
        if (!ctx) return;
        ctx.strokeStyle = "rgba(174, 194, 224, 0.6)"; // Blueish rain color
        ctx.lineWidth = this.size;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.speedX * 2, this.y - this.speedY * 2);
        ctx.stroke();
      }
    }

    const init = () => {
      particlesArray = [];
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [active]);

  return (
    <>
      {active && (
        <canvas 
          ref={canvasRef} 
          className="fixed inset-0 z-20 pointer-events-none opacity-60 mix-blend-screen"
        />
      )}
      
      <button 
        onClick={() => setActive(!active)}
        className={`fixed bottom-[80px] left-6 z-[100] flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-md transition-all duration-300 ${
          active 
            ? "bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.5)] scale-105" 
            : "bg-neutral-900/80 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600"
        }`}
      >
        <CloudRain className={`w-4 h-4 ${active ? "animate-pulse text-blue-400" : ""}`} />
        <span className="font-mono text-xs font-bold tracking-widest uppercase">
          {active ? "Weather: STORM" : "Simulate Storm"}
        </span>
      </button>
    </>
  );
}
