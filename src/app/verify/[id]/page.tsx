"use client";

import { useEffect, useState } from "react";
import VerifiedBadge from "@/components/ui/VerifiedBadge";
import { ScanLine, Box, Calendar, Fingerprint } from "lucide-react";

// Dummy database for simulation
const MOCK_DATABASE: Record<string, any> = {
  "045": {
    owner: "Agus Salim",
    model: "Gorpcore Alpha Shell V1",
    fabric: "Taslan Nylon Ripstop",
    manufactured: "August 2026",
    batch: "001 / 100",
  }
};

export default function VerifyPage({ params }: { params: { id: string } }) {
  const [isScanning, setIsScanning] = useState(true);
  const productData = MOCK_DATABASE[params.id];

  useEffect(() => {
    // Simulate a 2-second decryption/scanning process to build suspense
    const timer = setTimeout(() => {
      setIsScanning(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 selection:bg-neutral-800">
      <div className="w-full max-w-md">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold tracking-tighter uppercase">ALTITUDE</h1>
          <p className="text-neutral-500 font-mono text-xs mt-2 tracking-widest">NFC DECRYPTION PROTOCOL</p>
        </div>

        {isScanning ? (
          <div className="flex flex-col items-center justify-center py-20 border border-neutral-800 rounded-2xl bg-neutral-950 relative overflow-hidden">
            {/* Scanning Laser Line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
            <ScanLine className="w-16 h-16 text-neutral-600 animate-pulse mb-6" />
            <h2 className="text-neutral-400 font-mono text-sm uppercase tracking-widest animate-pulse">Decrypting Tag...</h2>
          </div>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-700">
            <VerifiedBadge isValid={!!productData} />
            
            {productData && (
              <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-neutral-900">
                  <Fingerprint className="text-neutral-500" />
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest">Registered Owner</p>
                    <p className="font-bold text-lg">{productData.owner}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-neutral-500 uppercase tracking-widest flex items-center gap-1"><Box size={12}/> Model</p>
                    <p className="font-medium text-sm">{productData.model}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs text-neutral-500 uppercase tracking-widest flex items-center gap-1"><Calendar size={12}/> Batch</p>
                    <p className="font-medium text-sm text-emerald-500">{productData.batch}</p>
                  </div>
                  <div className="flex flex-col gap-1 col-span-2 mt-2">
                    <p className="text-xs text-neutral-500 uppercase tracking-widest">Core Fabric</p>
                    <p className="font-medium text-sm">{productData.fabric}</p>
                  </div>
                </div>
              </div>
            )}
            
            <button className="w-full py-4 border border-neutral-800 text-neutral-400 rounded-xl hover:bg-neutral-900 hover:text-white transition-all text-sm font-bold tracking-widest uppercase">
              Access Secret Shop
            </button>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </main>
  );
}
