import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Line, Float } from '@react-three/drei';
import * as THREE from 'three';

const Node = ({ position, label, sublabel, color = "#00ffff", active, onClick }: { position: [number, number, number], label: string, sublabel?: string, color?: string, active?: boolean, onClick?: () => void }) => {
  return (
    <group position={position} onClick={onClick}>
      <mesh 
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <sphereGeometry args={[active ? 0.45 : 0.35, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={active ? 5 : 2} 
          wireframe={!active}
        />
      </mesh>
      <Text
        position={[0, 0.8, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
      >
        {label}
      </Text>
      {sublabel && (
        <Text
          position={[0, 0.5, 0]}
          fontSize={0.18}
          color={active ? "#00ffff" : "#888"}
          anchorX="center"
        >
          {sublabel}
        </Text>
      )}
    </group>
  );
};

export const ExperienceNetwork = () => {
  const [activeNode, setActiveNode] = useState<string | null>('tcs');
  
  const nodes = useMemo(() => [
    { id: 'tcs', pos: [0, 0, 0], label: 'TCS', sublabel: 'Systems Engineer' },
    { id: 'gcp-cert', pos: [0, 5, 0], label: 'GCP Professional', sublabel: 'Cloud Developer Certified', color: '#4285f4' },
    { id: 'award', pos: [-5, 4, 2], label: 'Star of the Month', sublabel: 'AI Hackathon Excellence', color: '#fbbf24' },
    { id: 'hackathons', pos: [5, 4, 2], label: 'AI Hackathons', sublabel: 'TCS Internal Innovator', color: '#8b5cf6' },
    { id: 'backend', pos: [-4, 3, -2], label: 'Backend Engineering', sublabel: 'Java & Spring Boot' },
    { id: 'micro', pos: [4, 3, -2], label: 'Microservices', sublabel: 'Distributed Systems' },
    { id: 'cloud', pos: [0, -4, -1], label: 'Cloud Deployment', sublabel: 'GCP & Docker' },
    { id: 'api', pos: [-5, -1, 1], label: 'REST APIs', sublabel: '99.9% Uptime' },
    { id: 'automation', pos: [5, -1, 1], label: 'CI/CD Automation', sublabel: 'Jenkins Pipelines' },
  ], []);

  const lines = useMemo(() => {
    const l = [];
    for (let i = 1; i < nodes.length; i++) {
      l.push({ start: nodes[0].pos, end: nodes[i].pos });
    }
    return l;
  }, [nodes]);

  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group>
      {nodes.map(n => (
        <Node 
          key={n.id} 
          position={n.pos as any} 
          label={n.label} 
          sublabel={n.sublabel} 
          active={activeNode === n.id}
          onClick={() => setActiveNode(n.id)}
        />
      ))}
      
      {lines.map((l, i) => (
        <Line
          key={i}
          points={[l.start as any, l.end as any]}
          color="#00ffff"
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}

      {/* Data Flow Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={500}
            array={new Float32Array(1500).map(() => (Math.random() - 0.5) * 15)}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#00ffff" transparent opacity={0.6} />
      </points>
    </group>
  );
};
