"use client";
import TiltCard from "./TiltCard";
import SoldOutProtocol from "./SoldOutProtocol";

export default function GallerySection() {
  const availableImages = [
    { src: "/photorealistic_jacket_1782147387936.png", title: "Apex Hardshell" },
    { src: "/outdoor_daily_jacket_1782140901108.png", title: "Urban Armor" },
  ];

  return (
    <section className="px-6 md:px-20 py-24 bg-transparent border-t border-neutral-900/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 uppercase tracking-widest text-center text-white">
          Field <span className="text-altitude-accent">Testing</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {availableImages.map((img, i) => (
            <TiltCard 
              key={i} 
              imageSrc={img.src} 
              title={img.title} 
              subtitle={`0${i+1} // ARCHIVE`} 
            />
          ))}
          
          {/* Third Item is Sold Out */}
          <div className="flex flex-col gap-4">
            <SoldOutProtocol 
              imageSrc="/techwear_jacket_1782140823796.png" 
              title="APEX PARKA V.1" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
