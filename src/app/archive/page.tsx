"use client";

import React, { useState } from "react";
import { Download, ShieldAlert, FileCode2, Lock } from "lucide-react";

export default function ArchivePage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      // Trigger blueprint view
      window.open("/perfect_blueprint.png", "_blank");
      setDownloading(false);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-black pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-3xl w-full relative z-10 animate-in fade-in slide-in-from-bottom-10 duration-1000">
        <div className="border border-neutral-800 bg-neutral-950 p-1 md:p-2 rounded-sm shadow-2xl shadow-red-900/10">
          <div className="border border-neutral-800 p-8 md:p-12">
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 flex items-center justify-center animate-pulse">
                <ShieldAlert className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h1 className="text-red-500 font-mono text-xl tracking-widest uppercase font-bold">Classified Archive</h1>
                <p className="text-neutral-500 font-mono text-xs">LEVEL 4 CLEARANCE REQUIRED</p>
              </div>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight">Open Source <br/> Patterns</h2>
            
            <p className="text-neutral-400 mb-10 leading-relaxed font-mono text-sm max-w-xl">
              Sebagian besar merek merahasiakan desain mereka. Kami tidak. 
              Di bawah ini adalah cetak biru produksi asli (Tech-Pack) dari aset unggulan kami. 
              Unduh polanya, beli material yang tepat, dan cobalah menjahitnya sendiri di rumah. 
              Kami menantangmu.
            </p>

            <div className="bg-[#0a192f] border border-cyan-900/50 p-6 flex flex-col md:flex-row items-center justify-between gap-6 transition-colors duration-500">
              <div className="flex items-center gap-4">
                <FileCode2 className="w-10 h-10 text-cyan-400" />
                <div>
                  <h3 className="text-cyan-400 font-mono font-bold tracking-widest">APEX_HARDSHELL_V1.pdf</h3>
                  <p className="text-cyan-600 font-mono text-xs">FILE SIZE: 42.8 MB // {isUnlocked ? 'DECRYPTED' : 'ENCRYPTED'}</p>
                </div>
              </div>

              {!isUnlocked ? (
                <button 
                  onClick={() => setIsUnlocked(true)}
                  className="px-6 py-3 bg-red-500/10 border border-red-500 text-red-500 font-mono text-sm tracking-widest uppercase hover:bg-red-500 hover:text-white transition-all flex items-center gap-2 group"
                >
                  <Lock className="w-4 h-4 group-hover:hidden" /> 
                  <span className="hidden group-hover:block">🔓</span>
                  Decrypt File
                </button>
              ) : (
                <button 
                  onClick={handleDownload}
                  disabled={downloading}
                  className="px-6 py-3 bg-cyan-500/10 border border-cyan-500 text-cyan-400 font-mono text-sm tracking-widest uppercase hover:bg-cyan-500 hover:text-black transition-all flex items-center gap-2"
                >
                  <Download className={`w-4 h-4 ${downloading ? 'animate-bounce' : ''}`} /> 
                  {downloading ? 'Downloading...' : 'Download File'}
                </button>
              )}
            </div>

            {/* Warning Text */}
            <div className="mt-8 border-l-2 border-neutral-700 pl-4">
              <p className="text-neutral-600 font-mono text-xs uppercase leading-loose">
                // WARNING: Dokumen ini berisikan spesifikasi perakitan tingkat militer. 
                Altitude Store tidak bertanggung jawab atas cedera yang terjadi saat 
                mengoperasikan mesin jahit industri, pemotong laser, atau mesin *seam-taping*.
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
