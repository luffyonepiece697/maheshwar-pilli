import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';

export const CameraController = ({ activeTab }: { activeTab: string }) => {
  const { camera, controls } = useThree() as any;

  useEffect(() => {
    if (!camera) return;

    let targetPos = { x: 0, y: 0, z: 10 };
    let targetLookAt = new THREE.Vector3(0, 0, 0);

    switch (activeTab) {
      case 'overview':
        targetPos = { x: 0, y: 0, z: 10 };
        break;
      case 'skills':
        targetPos = { x: 0, y: 5, z: 12 };
        break;
      case 'projects':
        targetPos = { x: 0, y: 0, z: 8 };
        break;
      case 'experience':
        targetPos = { x: 0, y: 0, z: 12 };
        break;
      case 'about':
        targetPos = { x: 0, y: 0, z: 15 };
        break;
    }

    gsap.to(camera.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 1.5,
      ease: "power3.inOut",
      onUpdate: () => {
        camera.lookAt(targetLookAt);
      }
    });

    if (controls) {
      gsap.to(controls.target, {
        x: targetLookAt.x,
        y: targetLookAt.y,
        z: targetLookAt.z,
        duration: 1.5,
        ease: "power3.inOut"
      });
    }
  }, [activeTab, camera, controls]);

  return null;
};
