import type { Rack, PalletMovement } from "../../types/warehouse";
import Pallet3D from "./Pallet3D";

interface Rack3DProps {
  rack: Rack;
  movements?: PalletMovement[];
}

export default function Rack3D({ rack, movements = [] }: Rack3DProps) {
  const postWidth = 0.05;
  const shelfThickness = 0.02;
  const numLevels = 10; // 10 layers high
  const levelHeight = rack.dimensions.height / numLevels;

  return (
    <group
      position={[
        rack.position.x,
        rack.position.y + rack.dimensions.height / 2,
        rack.position.z,
      ]}
    >
      {/* Vertical corner posts */}
      {[
        [-rack.dimensions.width / 2, -rack.dimensions.depth / 2],
        [rack.dimensions.width / 2, -rack.dimensions.depth / 2],
        [-rack.dimensions.width / 2, rack.dimensions.depth / 2],
        [rack.dimensions.width / 2, rack.dimensions.depth / 2],
      ].map(([x, z], index) => (
        <mesh key={`post-${index}`} position={[x, 0, z]}>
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
            <mesh position={[0, yPos, 0]}>
              <boxGeometry
                args={[
                  rack.dimensions.width,
                  shelfThickness,
                  rack.dimensions.depth,
                ]}
              />
              <meshStandardMaterial
                color="#5a5a5a"
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>

            {/* Front and back support bars */}
            <mesh
              position={[
                0,
                yPos - shelfThickness / 2,
                -rack.dimensions.depth / 2,
              ]}
            >
              <boxGeometry args={[rack.dimensions.width, 0.03, 0.03]} />
              <meshStandardMaterial
                color="#4a4a4a"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <mesh
              position={[
                0,
                yPos - shelfThickness / 2,
                rack.dimensions.depth / 2,
              ]}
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
            <mesh position={[-rack.dimensions.width / 2, yPos, 0]}>
              <boxGeometry args={[0.03, 0.03, rack.dimensions.depth]} />
              <meshStandardMaterial
                color="#4a4a4a"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            {/* Right side support */}
            <mesh position={[rack.dimensions.width / 2, yPos, 0]}>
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

      {/* Pallets visualization - placed at grid positions from backend */}
      {rack.items
        .filter((item) => item.position) // Only render items with positions
        .map((item) => {
          // Parse position string in format "layer.position.depth" (e.g., "3.5.2")
          const [layerStr, positionStr, depthStr] = item.position!.split(".");
          const layer = parseInt(layerStr, 10); // 0-9
          const position = parseInt(positionStr, 10); // 0-29
          const depth = parseInt(depthStr, 10); // 0-2

          const palletSize = 0.7;
          const levelHeight = rack.dimensions.height / 10;

          // Grid dimensions
          const positionsAlongLength = 30; // 30 positions along the length
          const positionsDeep = 3; // 3 positions deep

          // Calculate 3D position from grid coordinates
          // X: position along length (0-29) -> maps to rack width
          const xPos =
            -rack.dimensions.width / 2 +
            (position + 0.5) * (rack.dimensions.width / positionsAlongLength);
          // Y: layer (0-9) -> maps to rack height
          const yPos =
            -rack.dimensions.height / 2 +
            (layer + 1) * levelHeight +
            shelfThickness / 2 +
            palletSize / 2;
          // Z: depth (0-2) -> maps to rack depth
          const zPos =
            -rack.dimensions.depth / 2 +
            (depth + 0.5) * (rack.dimensions.depth / positionsDeep);

          // Check if this pallet has an active movement
          const activeMovement = movements.find(
            (movement) => movement.palletId === item.id && (movement.status === 'moving' || movement.status === 'pending')
          );

          // Hide pallets that are moving (they'll be rendered separately at top level)
          if (activeMovement) {
            return null;
          }

          // Use brown color for stationary pallets
          const palletColor = '#8b6f47';

          return (
            <Pallet3D
              key={item.id}
              position={[xPos, yPos, zPos]}
              color={palletColor}
            />
          );
        })}
    </group>
  );
}
