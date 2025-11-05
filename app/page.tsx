"use client";

import { Canvas } from "@react-three/fiber";
import { Model } from "./scene";

export default function Home() {
  return (
   <div className="h-screen overflow-hidden" id="r3f-section">
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Model trigger="#r3f-section" />
    </Canvas>
   </div>
  );
}
