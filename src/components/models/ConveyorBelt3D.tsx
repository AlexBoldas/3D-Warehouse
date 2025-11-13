import type { ConveyorBelt } from "../../types/warehouse";

interface ConveyorBelt3DProps {
  conveyorBelt: ConveyorBelt;
}

export default function ConveyorBelt3D({ conveyorBelt }: ConveyorBelt3DProps) {
  const width = conveyorBelt.width || 1.5; // Default width
  const height = conveyorBelt.height || 0.3; // Default height
  const length = conveyorBelt.length;
  const rotation = conveyorBelt.rotation ?? Math.PI / 2; // Default to 90 degrees if not specified

  return (
    <group
      position={[
        conveyorBelt.position.x,
        conveyorBelt.position.y + height / 2,
        conveyorBelt.position.z,
      ]}
      rotation={[0, rotation, 0]} // Use rotation from backend
    >
      {/* Main conveyor belt surface */}
      <mesh>
        <boxGeometry args={[length, height, width]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* Conveyor belt top surface (moving part) */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[length, 0.05, width * 0.9]} />
        <meshStandardMaterial color="#3a3a3a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Side supports */}
      <mesh position={[-length / 2, -height / 2, -width / 2]}>
        <boxGeometry args={[0.1, height * 0.8, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-length / 2, -height / 2, width / 2]}>
        <boxGeometry args={[0.1, height * 0.8, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[length / 2, -height / 2, -width / 2]}>
        <boxGeometry args={[0.1, height * 0.8, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[length / 2, -height / 2, width / 2]}>
        <boxGeometry args={[0.1, height * 0.8, 0.1]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

