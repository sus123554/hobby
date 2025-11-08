import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Sphere } from '@react-three/drei';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// 3D Wooden Furniture Model Component
const WoodenFurniture = () => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group 
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.1 : 1}
    >
      {/* Table Top */}
      <Box args={[3, 0.1, 1.5]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B4513" roughness={0.3} metalness={0.1} />
      </Box>
      
      {/* Table Legs */}
      <Box args={[0.1, 1, 0.1]} position={[-1.4, -0.5, -0.7]}>
        <meshStandardMaterial color="#654321" roughness={0.4} />
      </Box>
      <Box args={[0.1, 1, 0.1]} position={[1.4, -0.5, -0.7]}>
        <meshStandardMaterial color="#654321" roughness={0.4} />
      </Box>
      <Box args={[0.1, 1, 0.1]} position={[-1.4, -0.5, 0.7]}>
        <meshStandardMaterial color="#654321" roughness={0.4} />
      </Box>
      <Box args={[0.1, 1, 0.1]} position={[1.4, -0.5, 0.7]}>
        <meshStandardMaterial color="#654321" roughness={0.4} />
      </Box>

      {/* Chair */}
      <group position={[0, 0, -2]}>
        <Box args={[0.8, 0.05, 0.8]} position={[0, -0.4, 0]}>
          <meshStandardMaterial color="#A0522D" roughness={0.3} />
        </Box>
        <Box args={[0.8, 1.2, 0.05]} position={[0, 0.2, -0.4]}>
          <meshStandardMaterial color="#A0522D" roughness={0.3} />
        </Box>
      </group>
    </group>
  );
};

const Hero3D = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-warm-50 via-wood-50 to-warm-100 pt-20 overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 animate-pulse" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23654321\" fill-opacity=\"0.1\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content with Animations */}
          <motion.div 
            className="space-y-8 z-10"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-6">
              <motion.h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-medium text-wood-900 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Custom Wooden
                <br />
                <motion.span 
                  className="font-semibold text-wood-700 bg-gradient-to-r from-wood-600 to-wood-800 bg-clip-text text-transparent"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  Furniture & Interiors
                </motion.span>
              </motion.h1>
              
              <motion.p 
                className="text-base sm:text-lg md:text-xl text-warm-700 leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Handcrafted wooden furniture, custom doors, kitchen cabinets, and interior paneling solutions. 
                20+ years of expert craftsmanship bringing natural beauty and timeless elegance to your space.
              </motion.p>
            </div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(125, 94, 63, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/portfolio"
                  className="btn-primary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-lg inline-block text-center relative overflow-hidden group"
                >
                  <span className="relative z-10">Explore Our Work</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-wood-600 to-wood-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(125, 94, 63, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  to="/partnerships"
                  className="btn-secondary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-lg inline-block text-center relative overflow-hidden group"
                >
                  <span className="relative z-10">
                    <span className="hidden sm:inline">Work With Us (For Builders/Agencies)</span>
                    <span className="sm:hidden">Partner With Us</span>
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
          
          {/* Right 3D Scene */}
          <motion.div 
            className="relative h-96 lg:h-[600px]"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-wood-100/50 to-wood-200/30 rounded-2xl backdrop-blur-sm border border-wood-200/50 shadow-2xl">
              <Canvas
                camera={{ position: [5, 2, 5], fov: 50 }}
                className="rounded-2xl"
              >
                <ambientLight intensity={0.6} />
                <directionalLight 
                  position={[10, 10, 5]} 
                  intensity={1} 
                  castShadow
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
                />
                <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8B4513" />
                
                <WoodenFurniture />
                
                <OrbitControls 
                  enableZoom={false}
                  enablePan={false}
                  autoRotate
                  autoRotateSpeed={0.5}
                  maxPolarAngle={Math.PI / 2}
                  minPolarAngle={Math.PI / 4}
                />
              </Canvas>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              className="absolute top-4 right-4 bg-wood-700/10 backdrop-blur-sm rounded-full p-3 border border-wood-300/30"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-3 h-3 bg-wood-600 rounded-full"></div>
            </motion.div>
            
            <motion.div
              className="absolute bottom-8 left-4 bg-wood-600/10 backdrop-blur-sm rounded-lg p-2 border border-wood-300/30"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <div className="text-xs text-wood-700 font-medium">3D Interactive</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-wood-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-wood-600 rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero3D;