"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ScanLine, AlertCircle } from "lucide-react";

export default function CertificateScanner() {
  const [serial, setSerial] = useState("");
  const [status, setStatus] = useState<"idle" | "scanning" | "verified" | "error">("idle");

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (serial.trim() === "") return;
    
    setStatus("scanning");
    setTimeout(() => {
      // Simulate verification logic: If it starts with ALT, it's valid.
      if (serial.toUpperCase().startsWith("ALT")) {
        setStatus("verified");
      } else {
        setStatus("error");
      }
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {status === "idle" && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full"
          >
            <div className="bg-transparent border border-neutral-800 p-8 rounded-none">
              <h2 className="text-2xl font-bold uppercase tracking-widest text-white mb-2">ASSET VERIFICATION</h2>
              <p className="text-neutral-500 font-mono text-xs mb-8">ENTER TACTICAL SERIAL NUMBER.</p>
              
              <form onSubmit={handleVerify} className="flex flex-col gap-4">
                <input 
                  type="text" 
                  value={serial}
                  onChange={(e) => setSerial(e.target.value.toUpperCase())}
                  placeholder="e.g. ALT-042"
                  className="bg-black border border-neutral-700 text-white font-mono p-4 uppercase tracking-widest focus:outline-none focus:border-white transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-white text-black font-bold uppercase tracking-widest p-4 hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                >
                  <ScanLine className="w-5 h-5" />
                  INITIATE SCAN
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {status === "scanning" && (
          <motion.div 
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center py-12"
          >
            <div className="w-full h-1 bg-neutral-900 overflow-hidden relative mb-4">
              <motion.div 
                className="absolute top-0 left-0 bottom-0 bg-white"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
            <p className="text-white font-mono text-sm tracking-widest animate-pulse">QUERYING DECENTRALIZED DATABASE...</p>
          </motion.div>
        )}

        {status === "verified" && (
          <motion.div 
            key="verified"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full"
          >
            {/* The 3D Digital Twin Card */}
            <div style={{ perspective: "1000px" }} className="w-full shadow-2xl">
              <motion.div 
                animate={{ rotateY: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="w-full aspect-[3/4] bg-neutral-900 border border-neutral-700 relative overflow-hidden flex flex-col p-8"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Holographic Glare */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
                
                <div className="flex justify-between items-start mb-12">
                  <ShieldCheck className="w-8 h-8 text-white" />
                  <span className="bg-white text-black font-mono text-xs font-bold px-2 py-1">AUTHENTICATED</span>
                </div>
                
                <div className="mt-auto">
                  <p className="text-neutral-500 font-mono text-xs mb-1">ASSET SERIAL</p>
                  <p className="text-3xl font-mono text-white mb-6 tracking-widest">{serial}</p>
                  
                  <div className="grid grid-cols-2 gap-4 border-t border-neutral-800 pt-6">
                    <div>
                      <p className="text-neutral-500 font-mono text-[10px]">MATERIAL</p>
                      <p className="text-white font-mono text-xs">3L NYLON SHELL</p>
                    </div>
                    <div>
                      <p className="text-neutral-500 font-mono text-[10px]">HARDWARE</p>
                      <p className="text-white font-mono text-xs">YKK AQUAGUARD</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <button 
              onClick={() => { setStatus("idle"); setSerial(""); }}
              className="mt-8 w-full border border-neutral-800 text-neutral-400 font-mono text-xs py-4 hover:text-white hover:border-white transition-colors"
            >
              SCAN ANOTHER ASSET
            </button>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div 
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-red-950/20 border border-red-900 p-8 text-center"
          >
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-red-500 mb-2 uppercase tracking-widest">ASSET NOT FOUND</h3>
            <p className="text-red-500/70 font-mono text-xs mb-8 leading-relaxed">The serial number does not match any records in our database. Potential counterfeit detected.</p>
            <button 
              onClick={() => { setStatus("idle"); setSerial(""); }}
              className="bg-red-900 text-red-100 font-mono text-xs py-4 px-6 w-full hover:bg-red-800 transition-colors uppercase tracking-widest"
            >
              RETRY SCAN
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
