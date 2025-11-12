import { useRef } from 'react';
import * as THREE from 'three';

interface Pallet3DProps {
  position: [number, number, number];
  color?: string;
}

export default function Pallet3D({ position, color }: Pallet3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Pallet dimensions - perfect cube
  const palletSize = 0.7; // 0.7m x 0.7m x 0.7m (smaller to allow spacing)
  
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[palletSize, palletSize, palletSize]} />
      <meshStandardMaterial color={color || "#8b6f47"} />
    </mesh>
  );
}

