import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { Warehouse, PalletMovement } from '../types/warehouse';
import Rack3D from './models/Rack3D';
import WarehouseFloor from './models/WarehouseFloor';
import WarehouseWalls from './models/WarehouseWalls';
import ConveyorBelt3D from './models/ConveyorBelt3D';
import Pallet3D from './models/Pallet3D';

interface Warehouse3DProps {
  warehouse: Warehouse;
  movements?: PalletMovement[];
}

function WarehouseScene({ warehouse, movements = [] }: Warehouse3DProps) {
  const centerX = warehouse.dimensions.width / 2;
  const centerZ = warehouse.dimensions.depth / 2;
  const controlsRef = useRef<any>(null);
  const [completedMovementIds, setCompletedMovementIds] = useState<Set<string>>(new Set());
  
  // Clean up completed movement IDs that are no longer in the movements array
  useEffect(() => {
    const movementIds = new Set(movements.map(m => m.id));
    setCompletedMovementIds(prev => {
      const cleaned = new Set<string>();
      prev.forEach(id => {
        if (movementIds.has(id)) {
          cleaned.add(id);
        }
      });
      return cleaned;
    });
  }, [movements]);
  
  // Get active movements (moving or pending), excluding completed ones
  const activeMovements = useMemo(() => {
    return movements.filter(m => 
      (m.status === 'moving' || m.status === 'pending') && 
      !completedMovementIds.has(m.id)
    );
  }, [movements, completedMovementIds]);
  
  // Calculate initial positions for moving pallets
  const movingPallets = useMemo(() => {
    return activeMovements.map(movement => {
      const fromRack = warehouse.racks.find(r => r.id === movement.fromRackId);
      if (!fromRack) return null;
      
      // Parse positions
      const [fromLayer, fromPos, fromDepth] = movement.fromPosition.split('.').map(Number);
      
      // Calculate positions relative to rack
      const palletSize = 0.7;
      const shelfThickness = 0.02;
      const levelHeight = fromRack.dimensions.height / 10;
      const positionsAlongLength = 30;
      const positionsDeep = 3;
      
      // Start position (relative to fromRack) - must match Rack3D calculation
      const startX = -fromRack.dimensions.width / 2 + (fromPos + 0.5) * (fromRack.dimensions.width / positionsAlongLength);
      const startY = -fromRack.dimensions.height / 2 + (fromLayer + 1) * levelHeight + shelfThickness / 2 + palletSize / 2;
      const startZ = -fromRack.dimensions.depth / 2 + (fromDepth + 0.5) * (fromRack.dimensions.depth / positionsDeep);
      
      // Convert to world coordinates
      const worldStartPos: [number, number, number] = [
        fromRack.position.x + startX,
        fromRack.position.y + fromRack.dimensions.height / 2 + startY,
        fromRack.position.z + startZ
      ];
      
      // Get color for moving pallet
      const randomHue = (movement.palletId.charCodeAt(movement.palletId.length - 1) * 137.508) % 360;
      const palletColor = `hsl(${randomHue}, 70%, 50%)`;
      
      return {
        movement,
        startPos: worldStartPos,
        color: palletColor,
        itemId: movement.palletId
      };
    }).filter(Boolean) as Array<{
      movement: PalletMovement;
      startPos: [number, number, number];
      color: string;
      itemId: string;
    }>;
  }, [activeMovements, warehouse]);
  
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
        <Rack3D key={rack.id} rack={rack} movements={movements} />
      ))}
      
      {warehouse.conveyorBelts?.map((conveyorBelt) => (
        <ConveyorBelt3D key={conveyorBelt.id} conveyorBelt={conveyorBelt} />
      ))}
      
      {/* Render moving pallets at top level for animation */}
      {movingPallets.map(({ movement, startPos, color, itemId }) => (
        <Pallet3D
          key={`moving-${movement.id}`}
          position={startPos}
          color={color}
          movement={movement}
          warehouse={warehouse}
          itemId={itemId}
          onComplete={() => {
            // Mark this movement as completed to remove the pallet
            setCompletedMovementIds(prev => new Set(prev).add(movement.id));
          }}
        />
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

export default function Warehouse3D({ warehouse, movements = [] }: Warehouse3DProps) {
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
        <WarehouseScene warehouse={warehouse} movements={movements} />
      </Canvas>
    </div>
  );
}

