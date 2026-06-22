"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Compass, ScanLine, ShoppingCart, Zap } from "lucide-react";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  if (!mounted || !open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-start justify-center pt-32">
      <div className="w-full max-w-xl bg-altitude-dark border border-neutral-800 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <Command
          shouldFilter={false}
          className="w-full h-full flex flex-col"
        >
          <div className="flex items-center px-4 py-1 border-b border-neutral-800">
            <Search className="text-neutral-500 w-5 h-5 mr-3" />
            <Command.Input 
              autoFocus
              placeholder="Type a command or search..." 
              className="w-full bg-transparent border-none text-white focus:outline-none focus:ring-0 py-4 placeholder:text-neutral-500 font-mono text-sm"
            />
            <button onClick={() => setOpen(false)} className="text-[10px] bg-neutral-800 text-neutral-400 px-2 py-1 rounded font-mono tracking-widest border border-neutral-700">ESC</button>
          </div>

          <Command.List className="max-h-[300px] overflow-y-auto p-2">
            <Command.Empty className="py-6 text-center text-sm text-neutral-500 font-mono">No results found.</Command.Empty>

            <Command.Group heading={<div className="px-3 py-2 text-xs font-bold text-altitude-oliveLight uppercase tracking-widest">Navigation</div>}>
              <Command.Item className="px-3 py-3 flex items-center gap-3 text-sm text-neutral-300 hover:bg-altitude-charcoal hover:text-white rounded-lg cursor-pointer transition-colors">
                <Compass className="w-4 h-4 text-altitude-accent" />
                View Collection
              </Command.Item>
              <Command.Item className="px-3 py-3 flex items-center gap-3 text-sm text-neutral-300 hover:bg-altitude-charcoal hover:text-white rounded-lg cursor-pointer transition-colors">
                <ShoppingCart className="w-4 h-4 text-altitude-accent" />
                Open Cart
              </Command.Item>
            </Command.Group>

            <Command.Group heading={<div className="px-3 py-2 text-xs font-bold text-altitude-oliveLight uppercase tracking-widest mt-2">Developer Tools</div>}>
              <Command.Item className="px-3 py-3 flex items-center gap-3 text-sm text-neutral-300 hover:bg-altitude-charcoal hover:text-white rounded-lg cursor-pointer transition-colors">
                <ScanLine className="w-4 h-4 text-emerald-500" />
                NFC Authentication Protocol
              </Command.Item>
              <Command.Item className="px-3 py-3 flex items-center gap-3 text-sm text-neutral-300 hover:bg-altitude-charcoal hover:text-white rounded-lg cursor-pointer transition-colors">
                <Zap className="w-4 h-4 text-emerald-500" />
                Trigger AI Resizing
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
