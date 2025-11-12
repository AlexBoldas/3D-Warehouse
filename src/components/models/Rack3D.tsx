import { useRef } from 'react';
import * as THREE from 'three';
import type { Rack } from '../../types/warehouse';
import Pallet3D from './Pallet3D';

interface Rack3DProps {
  rack: Rack;
}

export default function Rack3D({ rack }: Rack3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const postWidth = 0.05;
  const shelfThickness = 0.02;
  const numLevels = 10; // 10 layers high
  const levelHeight = rack.dimensions.height / numLevels;

  return (
    <group position={[rack.position.x, rack.position.y + rack.dimensions.height / 2, rack.position.z]}>
      {/* Vertical corner posts */}
      {[
        [-rack.dimensions.width / 2, -rack.dimensions.depth / 2],
        [rack.dimensions.width / 2, -rack.dimensions.depth / 2],
        [-rack.dimensions.width / 2, rack.dimensions.depth / 2],
        [rack.dimensions.width / 2, rack.dimensions.depth / 2],
      ].map(([x, z], index) => (
        <mesh
          key={`post-${index}`}
          position={[x, 0, z]}
        >
          <boxGeometry args={[postWidth, rack.dimensions.height, postWidth]} />
          <meshStandardMaterial
            color="#4a4a4a"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Horizontal shelf levels */}
      {Array.from({ length: numLevels }).map((_, level) => {
        const yPos = -rack.dimensions.height / 2 + (level + 1) * levelHeight;
        return (
          <group key={`level-${level}`}>
            {/* Main shelf surface */}
            <mesh
              position={[0, yPos, 0]}
            >
              <boxGeometry args={[rack.dimensions.width, shelfThickness, rack.dimensions.depth]} />
              <meshStandardMaterial
                color="#5a5a5a"
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
            
            {/* Front and back support bars */}
            <mesh
              position={[0, yPos - shelfThickness / 2, -rack.dimensions.depth / 2]}
            >
              <boxGeometry args={[rack.dimensions.width, 0.03, 0.03]} />
              <meshStandardMaterial
                color="#4a4a4a"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <mesh
              position={[0, yPos - shelfThickness / 2, rack.dimensions.depth / 2]}
            >
              <boxGeometry args={[rack.dimensions.width, 0.03, 0.03]} />
              <meshStandardMaterial
                color="#4a4a4a"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      })}

      {/* Side support bars (optional, for extra stability) */}
      {Array.from({ length: numLevels - 1 }).map((_, level) => {
        const yPos = -rack.dimensions.height / 2 + (level + 1.5) * levelHeight;
        return (
          <group key={`side-support-${level}`}>
            {/* Left side support */}
            <mesh
              position={[-rack.dimensions.width / 2, yPos, 0]}
            >
              <boxGeometry args={[0.03, 0.03, rack.dimensions.depth]} />
              <meshStandardMaterial
                color="#4a4a4a"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            {/* Right side support */}
            <mesh
              position={[rack.dimensions.width / 2, yPos, 0]}
            >
              <boxGeometry args={[0.03, 0.03, rack.dimensions.depth]} />
              <meshStandardMaterial
                color="#4a4a4a"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      })}
      
      {/* Pallets visualization - placed on rack levels */}
      {rack.items.map((item, index) => {
        // Rack structure: width (length) = 30, depth (width) = 3, height (layers) = 10
        // Capacity: 30 (long) * 3 (deep) * 10 (high) = 900 pallets
        const itemsPerLength = Math.floor(rack.dimensions.width); // 30 pallets along the length
        const itemsPerDepth = Math.floor(rack.dimensions.depth); // 3 pallets deep (behind each other)
        const itemsPerLevel = itemsPerLength * itemsPerDepth; // 90 pallets per level
        
        const level = Math.floor(index / itemsPerLevel);
        const positionInLevel = index % itemsPerLevel;
        const positionAlongLength = positionInLevel % itemsPerLength; // 0-29
        const positionInDepth = Math.floor(positionInLevel / itemsPerLength); // 0-2 (front, middle, back)
        
        // Pallet dimensions: perfect cube (0.7m x 0.7m x 0.7m)
        const palletSize = 0.7;
        
        // Position pallet on shelf level (centered vertically on the pallet)
        const levelY = -rack.dimensions.height / 2 + (level + 1) * levelHeight + shelfThickness / 2 + palletSize / 2;
        const xPos = -rack.dimensions.width / 2 + (positionAlongLength + 0.5) * (rack.dimensions.width / itemsPerLength);
        const zPos = -rack.dimensions.depth / 2 + (positionInDepth + 0.5) * (rack.dimensions.depth / itemsPerDepth);
        
        // Generate a random color for each pallet based on item id
        const randomHue = (item.id.charCodeAt(item.id.length - 1) * 137.508) % 360;
        const palletColor = `hsl(${randomHue}, 70%, 50%)`;
        
        return (
          <Pallet3D
            key={item.id}
            position={[xPos, levelY, zPos]}
            color={palletColor}
          />
        );
      })}
      
    </group>
  );
}

