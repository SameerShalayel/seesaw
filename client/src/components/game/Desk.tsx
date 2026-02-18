import * as THREE from "three";

interface DeskProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export function Desk({ position, rotation = [0, 0, 0] }: DeskProps) {
  const deskColor = "#5C4033";
  const legColor = "#3a2a1a";

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2, 0.08, 1]} />
        <meshStandardMaterial color={deskColor} />
      </mesh>

      <mesh position={[-0.9, 0.375, -0.4]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color={legColor} />
      </mesh>
      <mesh position={[0.9, 0.375, -0.4]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color={legColor} />
      </mesh>
      <mesh position={[-0.9, 0.375, 0.4]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color={legColor} />
      </mesh>
      <mesh position={[0.9, 0.375, 0.4]} castShadow>
        <boxGeometry args={[0.08, 0.75, 0.08]} />
        <meshStandardMaterial color={legColor} />
      </mesh>

      <Monitor position={[0, 1.15, -0.2]} />

      <Keyboard position={[0, 0.81, 0.15]} />
    </group>
  );
}

function Monitor({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[0.8, 0.5, 0.05]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[0.72, 0.42]} />
        <meshStandardMaterial color="#1a3a5c" emissive="#1a3a5c" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, -0.3, 0]} castShadow>
        <boxGeometry args={[0.1, 0.1, 0.08]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0, -0.35, 0]} castShadow>
        <boxGeometry args={[0.3, 0.02, 0.15]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
}

function Keyboard({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.45, 0.02, 0.18]} />
      <meshStandardMaterial color="#444444" />
    </mesh>
  );
}
