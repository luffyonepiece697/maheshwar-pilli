import React, { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Line, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';

const ServiceNode = ({ name, pos, color = "#00ffff", onClick }: { name: string, pos: [number, number, number], color?: string, onClick: () => void }) => {
  return (
    <group position={pos} onClick={onClick}>
      <Sphere args={[0.4, 32, 32]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
      </Sphere>
      <Text position={[0, 0.7, 0]} fontSize={0.2} color="white">{name}</Text>
    </group>
  );
};

export const ArchitectureSimulation = () => {
  const [simulating, setSimulating] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const packetsRef = useRef<THREE.Group>(null);

  const services = [
    { name: 'API Gateway', pos: [0, 4, 0], role: 'Centralized entry point for all client requests. Handles routing, load balancing, and security.', tech: 'Spring Cloud Gateway' },
    { name: 'Eureka Server', pos: [-3, 2, 0], role: 'Service discovery and registry. Enables dynamic resilient service communication.', tech: 'Netflix Eureka' },
    { name: 'Microservices', pos: [3, 2, 0], role: 'Independent backend services (Order, User, Payment) responsible for business logic.', tech: 'Spring Boot, OpenFeign' },
    { name: 'Database Layer', pos: [0, -4, 0], role: 'Stores persistent application data and ensures consistency across services.', tech: 'PostgreSQL, MySQL', color: '#f89820' },
  ];

  const connections = [
    [0, 1], [0, 2], [1, 2], [2, 3]
  ];

  useFrame((state) => {
    if (simulating && packetsRef.current) {
      packetsRef.current.children.forEach((child, i) => {
        child.position.y -= 0.05;
        if (child.position.y < -5) child.position.y = 5;
      });
    }
  });

  return (
    <group>
      {services.map((s, i) => (
        <ServiceNode 
          key={s.name} 
          name={s.name} 
          pos={s.pos as any} 
          color={s.color} 
          onClick={() => setSelectedService(s.name)} 
        />
      ))}

      {connections.map(([start, end], i) => (
        <Line
          key={i}
          points={[services[start].pos as any, services[end].pos as any]}
          color="#00ffff"
          lineWidth={1}
          transparent
          opacity={0.2}
        />
      ))}

      <group ref={packetsRef}>
        {simulating && [...Array(20)].map((_, i) => (
          <mesh key={i} position={[(Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#00ffff" />
          </mesh>
        ))}
      </group>

      <Html position={[-8, 4, 0]}>
        <div className="bg-black/80 border border-cyan-500/50 p-4 rounded-lg backdrop-blur-md w-64">
          <h3 className="text-cyan-400 font-mono font-bold mb-2">SYSTEM MONITOR</h3>
          <button 
            onClick={() => setSimulating(!simulating)}
            className={`w-full py-2 font-mono text-xs border ${simulating ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-cyan-500/20 border-cyan-500 text-cyan-400'} transition-colors`}
          >
            {simulating ? 'STOP SIMULATION' : 'SIMULATE TRAFFIC'}
          </button>
          
          {selectedService && (
            <div className="mt-4 animate-in fade-in slide-in-from-bottom-2">
              <div className="text-[10px] text-cyan-500/50 uppercase mb-1">Service Details</div>
              <div className="text-white font-mono text-sm mb-1">{selectedService}</div>
              <div className="text-cyan-400 text-[9px] font-mono mb-2 uppercase tracking-tighter">
                {services.find(s => s.name === selectedService)?.tech}
              </div>
              <div className="text-white/70 text-xs leading-relaxed">
                {services.find(s => s.name === selectedService)?.role}
              </div>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
};
