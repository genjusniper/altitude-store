"use client";

import React, { Suspense, useState, useMemo, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, useGLTF, Html, useProgress } from "@react-three/drei";
import * as THREE from "three";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 border-2 border-altitude-accent border-t-transparent rounded-full animate-spin mb-2"></div>
        <div className="text-altitude-accent font-mono text-xs tracking-widest uppercase">
          Loading {progress.toFixed(0)}%
        </div>
      </div>
    </Html>
  );
}

function Hotspot({ position, title, description }: { position: [number, number, number], title: string, description: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <Html position={position} center zIndexRange={[100, 0]}>
      <div className="relative flex items-center justify-center">
        <div 
          className="w-4 h-4 bg-altitude-accent rounded-full cursor-pointer shadow-[0_0_15px_#ff5a00] hover:scale-150 transition-transform duration-300 relative z-10"
          onPointerDown={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        />
        <div className="absolute w-10 h-10 border border-altitude-accent rounded-full animate-ping pointer-events-none" />
        
        {isOpen && (
          <div className="absolute left-8 top-1/2 -translate-y-1/2 w-56 bg-altitude-charcoal/95 backdrop-blur-md border border-altitude-oliveLight p-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] animate-in fade-in zoom-in duration-300 pointer-events-none">
            <h4 className="text-altitude-accent font-bold text-sm tracking-wider uppercase mb-1">{title}</h4>
            <div className="w-8 h-px bg-altitude-accent mb-2"></div>
            <p className="text-neutral-300 text-xs leading-relaxed">{description}</p>
          </div>
        )}
      </div>
    </Html>
  );
}

function GarmentModel({ isXRay }: { isXRay: boolean }) {
  const { scene } = useGLTF("/jacket_ai.glb");
  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useEffect(() => {
    // Center the AI generated model
    const box = new THREE.Box3().setFromObject(clonedScene);
    const center = box.getCenter(new THREE.Vector3());
    clonedScene.position.sub(center);

    clonedScene.traverse((child: any) => {
      if (child.isMesh) {
        if (!child.userData.originalMaterial) {
          child.userData.originalMaterial = child.material;
        }
        
        if (isXRay) {
          child.material = new THREE.MeshBasicMaterial({
            color: new THREE.Color("#00ffff"),
            wireframe: true,
            transparent: true,
            opacity: 0.15,
          });
        } else {
          // Restore AI material with slight techwear styling to mask melted artifacts
          child.material = child.userData.originalMaterial;
          child.material.roughness = 0.5;
          child.material.metalness = 0.4;
          child.material.color = new THREE.Color("#151515");
          child.castShadow = true;
          child.receiveShadow = true;
        }
      }
    });
  }, [isXRay, clonedScene]);
  
  return (
    <group position={[0, -0.2, 0]}>
      {/* The AI Generated Jacket 3D model */}
      <primitive object={clonedScene} scale={2.5} rotation={[0.2, -Math.PI / 4, 0]} />
      
      {/* Hide hotspots in X-Ray mode for a cleaner look */}
      {!isXRay && (
        <>
          <Hotspot position={[0.5, 0.5, 0.8]} title="3L Gore-Tex® Pro" description="Waterproof and breathable ultra-light upper shell." />
          <Hotspot position={[-0.5, -0.5, 0.8]} title="Articulated Joints" description="Zero-restriction 3D movement patterns." />
          <Hotspot position={[0, 1.2, 0.5]} title="Magnetic Node" description="Fidlock® quick-release tactical pouch system." />
        </>
      )}

      <ContactShadows position={[0, -1.2, 0]} opacity={0.7} scale={5} blur={2} far={2} />
    </group>
  );
}

export default function ProductViewer() {
  const [isXRay, setIsXRay] = useState(false);

  return (
    <div className={`w-full h-[500px] md:h-[600px] lg:h-[700px] rounded-2xl overflow-hidden relative shadow-[0_0_40px_rgba(0,0,0,0.5)] border transition-colors duration-700 ${isXRay ? 'bg-[#0a192f] border-cyan-900/50' : 'bg-neutral-950 border-neutral-800'}`}>
      
      {/* X-Ray Grid Background Effect */}
      {isXRay && (
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,200,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,200,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none animate-in fade-in duration-1000" />
      )}

      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <h3 className={`text-sm font-bold tracking-widest uppercase flex items-center gap-2 ${isXRay ? 'text-cyan-400' : 'text-white'}`}>
          <span className={`w-2 h-2 rounded-full animate-pulse ${isXRay ? 'bg-cyan-400' : 'bg-altitude-accent'}`}></span>
          {isXRay ? 'SCANNING MODE' : 'Live Rendering'}
        </h3>
        <p className={`text-xs mt-1 font-mono uppercase tracking-widest ${isXRay ? 'text-cyan-600' : 'text-neutral-500'}`}>
          ASSET: APEX HARDSHELL 3D
        </p>
      </div>

      {/* X-Ray Toggle Button */}
      <div className="absolute top-6 right-6 z-10">
        <button 
          onClick={() => setIsXRay(!isXRay)}
          className={`px-4 py-2 font-mono text-xs tracking-widest uppercase border transition-all duration-300 flex items-center gap-2 ${
            isXRay 
              ? "bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]" 
              : "bg-black/50 border-neutral-700 text-neutral-400 hover:border-white hover:text-white"
          }`}
        >
          {isXRay ? "[X-RAY: ONLINE]" : "[X-RAY: OFFLINE]"}
        </button>
      </div>

      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={2} castShadow />
        <Environment preset="studio" />
        
        <Suspense fallback={<Loader />}>
          <GarmentModel isXRay={isXRay} />
        </Suspense>
        
        <OrbitControls enableZoom={false} autoRotate={true} autoRotateSpeed={isXRay ? 3 : 1} />
      </Canvas>

      <div className="absolute inset-x-0 bottom-8 flex items-center justify-center pointer-events-none">
        <div className={`border px-6 py-3 rounded-full text-xs font-mono tracking-widest uppercase shadow-2xl transition-all duration-500 ${
          isXRay ? "bg-[#0a192f]/80 border-cyan-500/50 text-cyan-400" : "bg-black/80 border-neutral-700 text-neutral-300"
        }`}>
          {isXRay ? "STRUCTURAL SCAN IN PROGRESS..." : "Drag to rotate"}
        </div>
      </div>
    </div>
  );
}
