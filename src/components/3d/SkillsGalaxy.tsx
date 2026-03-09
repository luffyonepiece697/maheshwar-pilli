import React, { useRef, useMemo, useState, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text, Float, MeshDistortMaterial, Billboard, Image } from '@react-three/drei';
import { SKILLS } from '../../constants';

const SkillPlanet = ({ skill, index, total }: { skill: any, index: number, total: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  const angle = (index / total) * Math.PI * 2;
  const radius = 8 + Math.random() * 4;
  const speed = 0.1 + Math.random() * 0.15;
  const yOffset = (Math.random() - 0.5) * 6;

  useFrame((state) => {
    if (orbitRef.current && !hovered) {
      orbitRef.current.rotation.y += speed * 0.01;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.z += 0.01;
    }
  });

  const planetPos: [number, number, number] = [
    Math.cos(angle) * radius, 
    yOffset, 
    Math.sin(angle) * radius
  ];

  return (
    <group ref={orbitRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <group position={planetPos}>
          <mesh 
            ref={meshRef} 
            onPointerOver={() => {
              setHovered(true);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHovered(false);
              document.body.style.cursor = 'auto';
            }}
          >
            <sphereGeometry args={[hovered ? 0.6 : 0.45, 32, 32]} />
            <MeshDistortMaterial 
              color={skill.color} 
              speed={hovered ? 4 : 2} 
              distort={hovered ? 0.6 : 0.4} 
              emissive={skill.color}
              emissiveIntensity={hovered ? 4 : 2}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Skill Logo */}
          <Billboard position={[0, 0, 0]}>
            <Suspense fallback={null}>
              <Image 
                url={skill.icon} 
                scale={hovered ? 0.8 : 0.6} 
                transparent 
                opacity={hovered ? 1 : 0.8}
                toneMapped={false}
              />
            </Suspense>
          </Billboard>

          <Text
            position={[0, 1.2, 0]}
            fontSize={0.35}
            color="white"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {skill.name}
          </Text>
        </group>
      </Float>
    </group>
  );
};

export const SkillsGalaxy = () => {
  return (
    <group position={[0, -2, 0]}>
      {/* Central Core */}
      <mesh>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial 
          color="#00ffff" 
          emissive="#00ffff" 
          emissiveIntensity={5} 
          wireframe
        />
      </mesh>
      
      {/* Planets */}
      {SKILLS.map((skill, i) => (
        <SkillPlanet key={skill.name} skill={skill} index={i} total={SKILLS.length} />
      ))}

      {/* Background Particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={1000}
            array={new Float32Array(3000).map(() => (Math.random() - 0.5) * 50)}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.5} />
      </points>
    </group>
  );
};
