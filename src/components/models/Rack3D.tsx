import { useRef } from 'react';
import * as THREE from 'three';
import type { Rack } from '../../types/warehouse';

interface Rack3DProps {
  rack: Rack;
}

export default function Rack3D({ rack }: Rack3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const postWidth = 0.05;
  const shelfThickness = 0.02;
  const numLevels = 4;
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
      
      {/* Items visualization - placed on rack levels */}
      {rack.items.map((item, index) => {
        // Calculate how many pallets fit per row based on width (each pallet is ~1 unit wide)
        const itemsPerRow = Math.floor(rack.dimensions.width);
        const level = Math.floor(index / itemsPerRow);
        const col = index % itemsPerRow;
        const itemWidth = rack.dimensions.width / itemsPerRow - 0.15;
        const itemHeight = 0.25;
        const itemDepth = rack.dimensions.depth - 0.15;
        const levelY = -rack.dimensions.height / 2 + (level + 1) * levelHeight + shelfThickness / 2 + itemHeight / 2;
        
        return (
          <mesh
            key={item.id}
            position={[
              -rack.dimensions.width / 2 + (col + 0.5) * (rack.dimensions.width / itemsPerRow),
              levelY,
              -rack.dimensions.depth / 2 + itemDepth / 2
            ]}
          >
            <boxGeometry args={[itemWidth, itemHeight, itemDepth]} />
            <meshStandardMaterial
              color={`hsl(${(index * 30) % 360}, 70%, 60%)`}
              opacity={0.85}
              transparent
            />
          </mesh>
        );
      })}
      
    </group>
  );
}

