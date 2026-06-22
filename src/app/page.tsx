import Hero from "@/components/ui/Hero";
import InteractiveJacketCard from "@/components/ui/InteractiveJacketCard";
import SizeRecommender from "@/components/ui/SizeRecommender";
import WaitlistForm from "@/components/ui/WaitlistForm";
import StorySection from "@/components/ui/StorySection";
import BentoFeatures from "@/components/ui/BentoFeatures";
import RevealText from "@/components/ui/RevealText";
import GallerySection from "@/components/ui/GallerySection";
import XRaySlider from "@/components/ui/XRaySlider";
import HackerTerminal from "@/components/ui/HackerTerminal";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-white selection:bg-altitude-olive relative">
      <HackerTerminal />
      <Hero />
      <StorySection />
      
      <section className="px-6 md:px-20 py-24 bg-transparent border-t border-neutral-900/50 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-6">
            <RevealText 
              text="BEYOND THE FABRIC." 
              className="text-4xl md:text-6xl font-bold tracking-tight"
            />
            
            <RevealText 
              text="We do not mass produce. Every ALTITUDE piece is engineered specifically for its wearer. Our 3D simulation represents the molecular structure of our proprietary Taslan Nylon blend, designed to offer zero restriction and ultimate weather protection."
              className="text-neutral-400 text-lg leading-relaxed"
            />
            
            <div className="mt-4 pt-6 border-t border-neutral-900">
              <WaitlistForm />
            </div>
          </div>
          
          <div className="w-full flex flex-col gap-8">
            <InteractiveJacketCard />
            <div className="flex justify-center">
              <SizeRecommender />
            </div>
          </div>
        </div>
      </section>

      <XRaySlider />
      <BentoFeatures />
      <GallerySection />

      <footer className="px-6 md:px-20 py-10 border-t border-neutral-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500 bg-transparent backdrop-blur-sm">
        <p>© 2026 ALTITUDE. Engineered in Indonesia.</p>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <a 
            href="https://celestial-3d-portfolio-8q9w7m1ed-agus-salim.vercel.app" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-cyan-500 hover:text-cyan-400 font-mono tracking-widest text-xs border border-cyan-500/30 hover:border-cyan-500/80 px-4 py-2 bg-cyan-500/5 hover:bg-cyan-500/10 transition-all duration-300"
          >
            [ ARCHITECT: AGUS SALIM ]
          </a>
          <div className="flex gap-4">
            <a href="#" className="hover:text-altitude-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-altitude-accent transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
