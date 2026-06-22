import { Shield, Target, Wind, Zap } from "lucide-react";

export default function BentoFeatures() {
  return (
    <section className="px-6 md:px-20 py-24 max-w-[1400px] mx-auto">
      <div className="mb-12 md:text-center flex flex-col items-start md:items-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white uppercase">
          Technical <span className="text-altitude-accent">Specifications</span>
        </h2>
        <p className="text-neutral-400 max-w-2xl md:text-lg font-mono text-sm">
          Sistem perlindungan cuaca tingkat lanjut. Dibangun untuk fungsionalitas murni.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[250px]">
        
        {/* Large Feature 2x2 */}
        <div className="md:col-span-2 md:row-span-2 rounded-3xl bg-neutral-900 border border-neutral-800 p-8 md:p-10 flex flex-col justify-between group hover:border-altitude-accent transition-all duration-500 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-altitude-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Shield className="w-12 h-12 text-altitude-accent relative z-10" />
          <div className="relative z-10 mt-12 md:mt-0">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white uppercase tracking-wider">Material Sciences</h3>
            <p className="text-neutral-400 leading-relaxed font-mono text-sm">
              Dibangun dengan 3-Layer Taslan Nylon bertekanan tinggi. Tahan air hingga 20,000mm hydrostatic head, memberikan sirkulasi udara mikro tanpa mengorbankan ketahanan struktural.
            </p>
          </div>
        </div>

        {/* Tall Feature 1x2 */}
        <div className="md:col-span-1 md:row-span-2 rounded-3xl bg-neutral-900 border border-neutral-800 p-8 flex flex-col justify-between group hover:border-neutral-500 transition-all duration-500 relative overflow-hidden shadow-2xl">
          <Target className="w-10 h-10 text-neutral-500" />
          <div className="mt-12 md:mt-0">
            <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">Utilitarian Design</h3>
            <p className="text-neutral-400 text-xs font-mono leading-relaxed">
              Dilengkapi 8 saku tersembunyi yang mendistribusikan beban bawaan secara merata. Tidak ada satupun jahitan dan detail yang dibuat tanpa fungsi praktis.
            </p>
          </div>
        </div>

        {/* Small Feature 1x1 */}
        <div className="md:col-span-1 md:row-span-1 rounded-3xl bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between group hover:border-white transition-all duration-300 shadow-2xl">
          <Wind className="w-8 h-8 text-neutral-400 group-hover:scale-110 transition-transform" />
          <div>
            <h3 className="font-bold text-white uppercase tracking-wider">Micro-Climate</h3>
            <p className="text-neutral-500 font-mono text-[10px] mt-2">Sistem ventilasi termal pasif.</p>
          </div>
        </div>

        {/* Small Feature 1x1 */}
        <div className="md:col-span-1 md:row-span-1 rounded-3xl bg-neutral-900 border border-neutral-800 p-6 flex flex-col justify-between group hover:border-amber-500 transition-all duration-300 shadow-2xl">
          <Zap className="w-8 h-8 text-amber-500 group-hover:rotate-12 transition-transform" />
          <div>
            <h3 className="font-bold text-white uppercase tracking-wider">Ergonomic Articulation</h3>
            <p className="text-neutral-500 font-mono text-[10px] mt-2">Sistem pola 3D bahu dan siku menghilangkan batasan gerak (zero-restriction).</p>
          </div>
        </div>
        
      </div>
    </section>
  );
}
