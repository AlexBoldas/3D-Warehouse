import type { WarehouseDimensions } from '../../types/warehouse';

interface WarehouseWallsProps {
  dimensions: WarehouseDimensions;
}

export default function WarehouseWalls({ dimensions }: WarehouseWallsProps) {
  const wallThickness = 0.2;
  
  return (
    <>
      {/* Back wall */}
      <mesh position={[dimensions.width / 2, dimensions.height / 2, 0]}>
        <boxGeometry args={[dimensions.width, dimensions.height, wallThickness]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
      {/* Front wall */}
      <mesh position={[dimensions.width / 2, dimensions.height / 2, dimensions.depth]}>
        <boxGeometry args={[dimensions.width, dimensions.height, wallThickness]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
      {/* Left wall */}
      <mesh position={[0, dimensions.height / 2, dimensions.depth / 2]}>
        <boxGeometry args={[wallThickness, dimensions.height, dimensions.depth]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
      {/* Right wall */}
      <mesh position={[dimensions.width, dimensions.height / 2, dimensions.depth / 2]}>
        <boxGeometry args={[wallThickness, dimensions.height, dimensions.depth]} />
        <meshStandardMaterial color="#d0d0d0" />
      </mesh>
    </>
  );
}

