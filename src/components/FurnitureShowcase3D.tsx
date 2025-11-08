import React, { useRef, useState, useMemo, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PresentationControls, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const WoodenCabinet = memo(() => {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={ref}>
      {/* Main cabinet body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 2.5, 0.8]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.4}
          metalness={0.1}
          envMapIntensity={1}
        />
      </mesh>

      {/* Left door */}
      <mesh position={[-0.5, 0, 0.42]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 2.4, 0.05]} />
        <meshStandardMaterial
          color="#A0522D"
          roughness={0.3}
          metalness={0.15}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Right door */}
      <mesh position={[0.5, 0, 0.42]} castShadow receiveShadow>
        <boxGeometry args={[0.95, 2.4, 0.05]} />
        <meshStandardMaterial
          color="#A0522D"
          roughness={0.3}
          metalness={0.15}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Left door handle */}
      <mesh position={[-0.5, -0.3, 0.47]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
        <meshStandardMaterial
          color="#C0A080"
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Right door handle */}
      <mesh position={[0.5, -0.3, 0.47]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
        <meshStandardMaterial
          color="#C0A080"
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Top shelf/surface */}
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.1, 0.85]} />
        <meshStandardMaterial
          color="#654321"
          roughness={0.35}
          metalness={0.1}
          envMapIntensity={1.1}
        />
      </mesh>

      {/* Bottom base */}
      <mesh position={[0, -1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.15, 0.85]} />
        <meshStandardMaterial
          color="#654321"
          roughness={0.35}
          metalness={0.1}
          envMapIntensity={1.1}
        />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.9, -1.4, 0.35]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.15, 0.12]} />
        <meshStandardMaterial
          color="#5C3D2E"
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.9, -1.4, 0.35]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.15, 0.12]} />
        <meshStandardMaterial
          color="#5C3D2E"
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>

      {/* Decorative panel detail on left door */}
      <mesh position={[-0.5, 0.3, 0.43]} castShadow>
        <boxGeometry args={[0.7, 1.5, 0.02]} />
        <meshStandardMaterial
          color="#996633"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>

      {/* Decorative panel detail on right door */}
      <mesh position={[0.5, 0.3, 0.43]} castShadow>
        <boxGeometry args={[0.7, 1.5, 0.02]} />
        <meshStandardMaterial
          color="#996633"
          roughness={0.5}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
});

WoodenCabinet.displayName = 'WoodenCabinet';

const Lights = memo(() => {
  return (
    <>
      {/* Main key light - warm and directional */}
      <directionalLight
        position={[8, 6, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Fill light - softer, from the side */}
      <directionalLight position={[-5, 4, 3]} intensity={0.6} color="#f5e6d3" />

      {/* Back light - subtle rim lighting */}
      <directionalLight position={[0, 3, -8]} intensity={0.4} color="#d4a574" />

      {/* Ambient light for overall brightness */}
      <ambientLight intensity={0.5} color="#ffffff" />

      {/* Point light for subtle reflections */}
      <pointLight position={[4, 5, 4]} intensity={0.3} color="#ffebcd" />
    </>
  );
});

Lights.displayName = 'Lights';

const FurnitureShowcase = () => {
  const navigate = useNavigate();
  const [isHovering, setIsHovering] = useState(false);

  const handleViewMore = () => {
    navigate('/portfolio');
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-warm-50 to-wood-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-wood-900 mb-4 font-display">
            Explore Our Craftsmanship in 3D
          </h2>
          <p className="text-lg text-wood-700 max-w-2xl mx-auto">
            Experience the fine details and premium finishes of our custom wooden furniture collection
          </p>
        </motion.div>

        {/* 3D Showcase Container */}
        <motion.div
          className="relative bg-white rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-warm-50 via-white to-wood-50 pointer-events-none z-0" />

          {/* 3D Canvas Container */}
          <div className="relative h-96 md:h-[500px] w-full">
            <Canvas
              shadows
              dpr={[1, 2]}
              camera={{
                position: [0, 0.5, 4],
                fov: 45,
              }}
            >
              <Lights />
              <Environment preset="warm" intensity={0.6} />

              <PresentationControls
                speed={1.5}
                global
                zoom={1}
                rotation={[0, 0, 0]}
              >
                <WoodenCabinet />
              </PresentationControls>

              {/* Ground plane with shadow */}
              <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -1.2, 0]}
                receiveShadow
              >
                <planeGeometry args={[10, 10]} />
                <shadowMaterial
                  opacity={0.15}
                  color="#000000"
                />
              </mesh>
            </Canvas>
          </div>

          {/* Instruction overlay */}
          {!isHovering && (
            <motion.div
              className="absolute bottom-6 left-6 right-6 text-center"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p className="text-sm text-wood-600 font-medium">
                ✋ Drag to rotate • Scroll to zoom
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Call-to-action button */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <button
            onClick={handleViewMore}
            className="group relative px-8 py-4 bg-gradient-to-r from-wood-600 to-wood-700 text-warm-50 font-semibold rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-wood-700 to-wood-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            <span className="relative flex items-center gap-2">
              View Full Interior Work
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
          </button>
        </motion.div>

        {/* Features row below button */}
        <motion.div
          className="grid grid-cols-3 gap-6 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          {[
            { icon: '🌳', label: 'Premium Woods' },
            { icon: '✨', label: 'Expert Craftsmanship' },
            { icon: '🎨', label: 'Custom Designs' },
          ].map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl mb-2">{feature.icon}</div>
              <p className="text-wood-700 font-medium">{feature.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(FurnitureShowcase);
