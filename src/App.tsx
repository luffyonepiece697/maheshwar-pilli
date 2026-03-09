import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { HUD } from './components/HUD';
import { SkillsGalaxy } from './components/3d/SkillsGalaxy';
import { ProjectTerminal } from './components/3d/ProjectTerminal';
import { ExperienceNetwork } from './components/3d/ExperienceNetwork';
import { ArchitectureSimulation } from './components/3d/ArchitectureSimulation';
import { CameraController } from './components/3d/CameraController';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const taglines = [
    "Google Cloud Professional Cloud Developer Certified",
    "Star of the Month Award Winner - AI Hackathon Excellence",
    "350+ DSA Problems Solved across Coding Platforms",
    "Engineering scalable backend systems for enterprise applications",
    "Designing resilient microservices architectures for high-availability systems",
    "Optimizing high-performance APIs for real-world production workloads",
    "Building cloud-ready distributed systems with containerized deployments",
    "Delivering fault-tolerant backend platforms with automation and DevOps"
  ];
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen bg-black overflow-hidden selection:bg-cyan-500/30">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full h-full relative"
        >
          <HUD activeTab={activeTab} setActiveTab={setActiveTab} />

          <Canvas shadows dpr={[1, 2]} gl={{ antialias: true }}>
            <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
            <CameraController activeTab={activeTab} />
            <OrbitControls 
              enablePan={false} 
              enableZoom={true} 
              maxDistance={25} 
              minDistance={3}
              makeDefault
            />
            
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
            <spotLight position={[-10, 20, 10]} angle={0.15} penumbra={1} intensity={2} castShadow color="#00ffff" />

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <group>
              {activeTab === 'overview' && (
                <group>
                  <mesh>
                    <sphereGeometry args={[2, 64, 64]} />
                    <meshStandardMaterial color="#00ffff" wireframe transparent opacity={0.1} />
                  </mesh>
                  <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
                    <gridHelper args={[40, 40, "#00ffff", "#002222"]} />
                  </mesh>
                </group>
              )}

              {activeTab === 'skills' && <SkillsGalaxy />}
              {activeTab === 'projects' && <ProjectTerminal />}
              {activeTab === 'experience' && <ExperienceNetwork />}
              {activeTab === 'about' && <ArchitectureSimulation />}
            </group>

            {/* Post Processing */}
            {/* Note: EffectComposer might need specific setup, using simple bloom if available */}
          </Canvas>

          {/* Overlay Info for Overview */}
          {activeTab === 'overview' && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center"
              >
                <h2 className="text-7xl md:text-9xl font-bold text-white/10 tracking-tighter uppercase select-none">
                  BACKEND
                </h2>
                <div className="mt-[-2rem] md:mt-[-4rem]">
                  <h3 className="text-4xl md:text-6xl font-bold text-white tracking-tight">MAHESHWAR PILLI</h3>
                  <AnimatePresence mode="wait">
                    <motion.p 
                      key={taglineIndex}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      className="text-cyan-400 font-mono text-xs md:text-sm tracking-[0.2em] mt-4 uppercase max-w-2xl mx-auto leading-loose"
                    >
                      {taglines[taglineIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          )}

          {/* Architecture Overlay */}
          {activeTab === 'about' && (
            <div className="absolute top-20 right-10 w-80 pointer-events-none">
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-black/60 border border-white/10 p-6 backdrop-blur-xl rounded-2xl pointer-events-auto"
              >
                <h4 className="text-cyan-400 font-mono text-xs uppercase mb-4">Engineering Philosophy</h4>
                <p className="text-white/80 text-sm leading-relaxed font-light">
                  I design backend systems following core distributed system principles:
                  Scalability, Reliability, Fault Tolerance, and Observability.
                </p>
                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="text-[10px] text-white/40 uppercase mb-2">System Metrics</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-cyan-400 text-xs font-mono">350+</div>
                      <div className="text-[8px] text-white/40 uppercase">DSA Solved</div>
                    </div>
                    <div>
                      <div className="text-cyan-400 text-xs font-mono">99.9%</div>
                      <div className="text-[8px] text-white/40 uppercase">API Uptime</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
