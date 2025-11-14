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
  onComplete?: () => void;
}

export default function Pallet3D({ position, color, movement, warehouse, itemId, onComplete }: Pallet3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number>(movement?.startTime || Date.now());
  const hasCompletedRef = useRef<boolean>(false);
  
  // Update start time when movement changes
  useEffect(() => {
    if (movement?.startTime) {
      startTimeRef.current = movement.startTime;
      hasCompletedRef.current = false; // Reset completion flag when new movement starts
    }
  }, [movement?.startTime]);
  
  // Pallet dimensions - perfect cube
  const palletSize = 0.7; // 0.7m x 0.7m x 0.7m (smaller to allow spacing)
  
  // Calculate waypoints for multi-stage animation: rack → small conveyor → main conveyor
  const { waypoints, duration } = useMemo(() => {
    if (!movement || !warehouse || movement.status !== 'moving' || !movement.toConveyorId) {
      return { waypoints: [position], duration: 0 };
    }
    
    // Find from rack, small conveyor, and main conveyor
    const fromRack = warehouse.racks.find(r => r.id === movement.fromRackId);
    const smallConveyor = warehouse.conveyorBelts?.find(cb => cb.id === movement.toConveyorId);
    const mainConveyor = warehouse.conveyorBelts?.find(cb => cb.id === 'conveyor-main');
    
    if (!fromRack || !smallConveyor || !mainConveyor) {
      return { waypoints: [position], duration: 0 };
    }
    
    const conveyorHeight = 0.3; // Standard height
    const palletY = conveyorHeight + palletSize / 2;
    
    // Waypoint 1: On small conveyor at rack position (where pallet lands from rack)
    const waypoint1: [number, number, number] = [
      fromRack.position.x, // Rack X position
      palletY,
      smallConveyor.position.z // Small conveyor Z position
    ];
    
    // Waypoint 2: End of small conveyor (where it meets main conveyor)
    // Small conveyor runs along X-axis (rotation: 0), center at position.x, length extends ±length/2
    // So it extends from position.x - length/2 to position.x + length/2
    const smallConveyorEndX = smallConveyor.position.x + smallConveyor.length / 2;
    const waypoint2: [number, number, number] = [
      smallConveyorEndX, // End of small conveyor (closest to main conveyor)
      palletY,
      smallConveyor.position.z // Same Z as small conveyor
    ];
    
    // Waypoint 3: On main conveyor at connection point
    // Main conveyor runs along Z-axis (rotation: Math.PI/2), center at position.z
    const waypoint3: [number, number, number] = [
      mainConveyor.position.x, // Main conveyor X position
      palletY,
      smallConveyor.position.z // At the small conveyor's Z (connection point)
    ];
    
    // Waypoint 4: Final position on main conveyor (at one end of the main conveyor)
    // Main conveyor runs along Z-axis (rotation: Math.PI/2), so it extends from position.z - length/2 to position.z + length/2
    // We'll send pallets to the positive Z end (further from origin)
    const mainConveyorEndZ = mainConveyor.position.z + mainConveyor.length / 2;
    const waypoint4: [number, number, number] = [
      mainConveyor.position.x, // Main conveyor X position
      palletY,
      mainConveyorEndZ // One end of the main conveyor
    ];
    
    return {
      waypoints: [waypoint1, waypoint2, waypoint3, waypoint4],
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
  
  // Animate position through waypoints if moving
  useFrame(() => {
    if (!meshRef.current) return;
    
    if (!movement || movement.status !== 'moving' || waypoints.length <= 1) {
      // Ensure position is set correctly when not moving
      meshRef.current.position.set(position[0], position[1], position[2]);
      return;
    }
    
    const elapsed = Date.now() - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easedProgress = easeInOutCubic(progress);
    
    // Calculate position along waypoints
    // We have: start position → waypoint1 → waypoint2 → waypoint3 → waypoint4
    // Split progress into segments
    const numSegments = waypoints.length; // 4 waypoints = 4 segments
    const segmentProgress = easedProgress * numSegments;
    const currentSegment = Math.floor(segmentProgress);
    const segmentT = segmentProgress - currentSegment;
    
    let currentPos: [number, number, number];
    let nextPos: [number, number, number];
    
    if (currentSegment === 0) {
      // From start position to waypoint 1
      currentPos = position;
      nextPos = waypoints[0];
    } else if (currentSegment < numSegments) {
      // Between waypoints
      currentPos = waypoints[currentSegment - 1];
      nextPos = waypoints[currentSegment];
    } else {
      // Past last waypoint, stay at final position
      currentPos = waypoints[waypoints.length - 1];
      nextPos = waypoints[waypoints.length - 1];
    }
    
    // Interpolate between current and next waypoint
    meshRef.current.position.x = THREE.MathUtils.lerp(currentPos[0], nextPos[0], segmentT);
    meshRef.current.position.y = THREE.MathUtils.lerp(currentPos[1], nextPos[1], segmentT);
    meshRef.current.position.z = THREE.MathUtils.lerp(currentPos[2], nextPos[2], segmentT);
    
    // Notify parent when animation completes (reached final waypoint)
    if (progress >= 1 && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      if (onComplete) {
        onComplete();
      }
    }
  });
  
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[palletSize, palletSize, palletSize]} />
      <meshStandardMaterial color={color || "#8b6f47"} />
    </mesh>
  );
}

