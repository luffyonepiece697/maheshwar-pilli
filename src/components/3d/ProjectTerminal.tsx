import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS } from '../../constants';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const ProjectCard = ({ project, index, active, setActive }: { project: any, index: number, active: boolean, setActive: any }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const spacing = 8;
  const xPos = (index - (PROJECTS.length - 1) / 2) * spacing;

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={[xPos, 0, active ? 1 : 0]}>
        <mesh 
          ref={meshRef} 
          onClick={(e) => {
            e.stopPropagation();
            setActive(project.id);
          }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = 'auto')}
        >
          <planeGeometry args={[4.5, 6]} />
          <meshPhysicalMaterial 
            transparent 
            opacity={active ? 0.4 : 0.15} 
            roughness={0.1} 
            metalness={0.9} 
            transmission={0.6}
            thickness={1.5}
            color={active ? "#00ffff" : "#ffffff"}
          />
          
          <Text
            position={[0, 2.2, 0.1]}
            fontSize={0.35}
            color="white"
            maxWidth={4}
            textAlign="center"
          >
            {project.title}
          </Text>

          <Html position={[0, -1.5, 0.1]} center transform distanceFactor={10}>
            <div className={cn(
              "w-56 p-4 rounded-xl border transition-all duration-500 backdrop-blur-md",
              active ? "bg-cyan-500/10 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]" : "bg-white/5 border-white/10"
            )}>
              <p className="text-[10px] text-white/70 leading-relaxed mb-3 font-sans">
                {project.description}
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {project.tech.map((t: string) => (
                  <span key={t} className="text-[9px] px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/30 rounded text-cyan-300 uppercase font-mono">
                    {t}
                  </span>
                ))}
              </div>
              {active && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 pt-4 border-t border-white/10"
                >
                  <div className="text-[8px] text-cyan-500 uppercase tracking-widest mb-2">Key Highlights</div>
                  <ul className="text-left space-y-1">
                    {project.highlights.map((h: string, i: number) => (
                      <li key={i} className="text-[9px] text-white/60 flex items-start gap-2">
                        <span className="text-cyan-500 mt-1">▹</span> {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </Html>
        </mesh>

        {/* Border Glow */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[4.1, 5.1]} />
          <meshBasicMaterial color="#00ffff" transparent opacity={active ? 0.5 : 0.1} />
        </mesh>
      </group>
    </Float>
  );
};

export const ProjectTerminal = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <group position={[0, 0, -5]}>
      {PROJECTS.map((p, i) => (
        <ProjectCard 
          key={p.id} 
          project={p} 
          index={i} 
          active={activeId === p.id}
          setActive={setActiveId}
        />
      ))}
    </group>
  );
};
