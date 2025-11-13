import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { PalletMovement, Warehouse } from '../../types/warehouse';

interface Pallet3DProps {
  position: [number, number, number];
  color?: string;
  movement?: PalletMovement;
  warehouse?: Warehouse;
  itemId?: string;
}

export default function Pallet3D({ position, color, movement, warehouse, itemId }: Pallet3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number>(movement?.startTime || Date.now());
  
  // Update start time when movement changes
  useEffect(() => {
    if (movement?.startTime) {
      startTimeRef.current = movement.startTime;
    }
  }, [movement?.startTime]);
  
  // Pallet dimensions - perfect cube
  const palletSize = 0.7; // 0.7m x 0.7m x 0.7m (smaller to allow spacing)
  
  // Calculate end position if moving
  const { endPos, duration } = useMemo(() => {
    if (!movement || !warehouse || movement.status !== 'moving' || !movement.toConveyorId) {
      return { endPos: position, duration: 0 };
    }
    
    // Find from rack and to conveyor
    const fromRack = warehouse.racks.find(r => r.id === movement.fromRackId);
    const toConveyor = warehouse.conveyorBelts?.find(cb => cb.id === movement.toConveyorId);
    
    if (!fromRack || !toConveyor) {
      return { endPos: position, duration: 0 };
    }
    
    // End position: on the conveyor belt
    // The conveyor group is positioned at: position.y + height / 2
    // The top surface mesh is at: [0, height / 2, 0] relative to group
    // So world Y of top surface = position.y + height / 2 + height / 2 = position.y + height
    const conveyorHeight = toConveyor.height || 0.3;
    const conveyorY = toConveyor.position.y + conveyorHeight + palletSize / 2;
    
    // Position on conveyor: 
    // - X: at the rack's X position (where the conveyor connects to the rack)
    // - Z: at the conveyor's Z position (conveyor runs along X-axis, so Z is constant)
    const conveyorX = fromRack.position.x; // Rack is at x: 50, conveyor starts there
    const conveyorZ = toConveyor.position.z; // Use conveyor's Z position
    
    const worldEndPos: [number, number, number] = [
      conveyorX,
      conveyorY,
      conveyorZ
    ];
    
    // Debug logging
    if (movement && movement.status === 'moving') {
      console.log('Pallet movement end position:', {
        palletId: movement.palletId,
        fromRack: fromRack.id,
        toConveyor: toConveyor.id,
        startPos: position,
        endPos: worldEndPos,
        conveyorPos: toConveyor.position,
        conveyorHeight
      });
    }
    
    return {
      endPos: worldEndPos,
      duration: movement.estimatedDuration || 10000
    };
  }, [movement, warehouse, position, palletSize]);
  
  // Initialize position when component mounts or position changes
  useEffect(() => {
    if (meshRef.current && (!movement || movement.status !== 'moving')) {
      // Set to initial position if not moving
      meshRef.current.position.set(position[0], position[1], position[2]);
    }
  }, [position, movement]);
  
  // Animate position if moving
  useFrame(() => {
    if (!meshRef.current) return;
    
    if (!movement || movement.status !== 'moving') {
      // Ensure position is set correctly when not moving
      meshRef.current.position.set(position[0], position[1], position[2]);
      return;
    }
    
    const elapsed = Date.now() - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easedProgress = easeInOutCubic(progress);
    
    // Interpolate position from start (position prop) to end
    meshRef.current.position.x = THREE.MathUtils.lerp(position[0], endPos[0], easedProgress);
    meshRef.current.position.y = THREE.MathUtils.lerp(position[1], endPos[1], easedProgress);
    meshRef.current.position.z = THREE.MathUtils.lerp(position[2], endPos[2], easedProgress);
  });
  
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[palletSize, palletSize, palletSize]} />
      <meshStandardMaterial color={color || "#8b6f47"} />
    </mesh>
  );
}

