import type { WarehouseDimensions } from '../../types/warehouse';

interface WarehouseFloorProps {
  dimensions: WarehouseDimensions;
}

export default function WarehouseFloor({ dimensions }: WarehouseFloorProps) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[dimensions.width / 2, 0, dimensions.depth / 2]}>
      <planeGeometry args={[dimensions.width, dimensions.depth]} />
      <meshStandardMaterial color="#e0e0e0" />
    </mesh>
  );
}

