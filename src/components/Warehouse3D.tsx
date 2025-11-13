import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { Warehouse } from '../types/warehouse';
import Rack3D from './models/Rack3D';
import WarehouseFloor from './models/WarehouseFloor';
import WarehouseWalls from './models/WarehouseWalls';
import ConveyorBelt3D from './models/ConveyorBelt3D';

interface Warehouse3DProps {
  warehouse: Warehouse;
}

function WarehouseScene({ warehouse }: Warehouse3DProps) {
  const centerX = warehouse.dimensions.width / 2;
  const centerZ = warehouse.dimensions.depth / 2;
  const controlsRef = useRef<any>(null);
  
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[25, 10, 15]} intensity={0.5} />
      
      {/* Grid helper for debugging */}
      <gridHelper args={[100, 20]} />
      
      {/* Axes helper for debugging */}
      <axesHelper args={[10]} />
      
      <WarehouseFloor dimensions={warehouse.dimensions} />
      <WarehouseWalls dimensions={warehouse.dimensions} />
      
      {warehouse.racks.map((rack) => (
        <Rack3D key={rack.id} rack={rack} />
      ))}
      
      {warehouse.conveyorBelts?.map((conveyorBelt) => (
        <ConveyorBelt3D key={conveyorBelt.id} conveyorBelt={conveyorBelt} />
      ))}
      
      <OrbitControls
        ref={controlsRef}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={10}
        maxDistance={100}
        target={[centerX, 0, centerZ]}
        makeDefault
        // Ensure controls work even when clicking on objects
        enableDamping={false}
      />
    </>
  );
}

export default function Warehouse3D({ warehouse }: Warehouse3DProps) {
  return (
    <div style={{ width: '100%', height: '100vh', background: '#1a1a1a', margin: 0, padding: 0 }}>
      <Canvas
        style={{ width: '100%', height: '100%' }}
        gl={{ antialias: true }}
        camera={{ position: [30, 20, 30], fov: 50 }}
        onPointerMissed={() => {
          // Reset any pointer captures when clicking on empty space
        }}
      >
        <WarehouseScene warehouse={warehouse} />
      </Canvas>
    </div>
  );
}

