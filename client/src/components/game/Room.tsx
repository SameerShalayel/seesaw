import * as THREE from "three";
import { useTexture } from "@react-three/drei";

export function Room() {
  const woodTexture = useTexture("/textures/wood.jpg");
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(6, 6);

  const wallColor = "#f0f0f5";
  const accentWall = "#1a1a2e";
  const floorTint = "#d4c4a8";
  const ceilingColor = "#fafafa";
  const baseboardColor = "#2a2a3e";

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial map={woodTexture} color={floorTint} roughness={0.4} metalness={0.1} />
      </mesh>

      <mesh position={[0, 4, -8]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color={accentWall} side={THREE.DoubleSide} roughness={0.8} />
      </mesh>

      <mesh position={[-8, 4, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color={wallColor} side={THREE.DoubleSide} roughness={0.9} />
      </mesh>

      <mesh position={[8, 4, -6.25]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[3.5, 8]} />
        <meshStandardMaterial color={wallColor} side={THREE.DoubleSide} roughness={0.9} />
      </mesh>
      <mesh position={[8, 4, 3.25]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9.5, 8]} />
        <meshStandardMaterial color={wallColor} side={THREE.DoubleSide} roughness={0.9} />
      </mesh>
      <mesh position={[8, 6.25, -3]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[3, 3.5]} />
        <meshStandardMaterial color={wallColor} side={THREE.DoubleSide} roughness={0.9} />
      </mesh>

      <mesh position={[0, 4, 8]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[16, 8]} />
        <meshStandardMaterial color={wallColor} side={THREE.DoubleSide} roughness={0.9} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 8, 0]}>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial color={ceilingColor} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0, 0.08, -7.95]}>
        <boxGeometry args={[16, 0.15, 0.1]} />
        <meshStandardMaterial color={baseboardColor} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[-7.95, 0.08, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[16, 0.15, 0.1]} />
        <meshStandardMaterial color={baseboardColor} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[7.95, 0.08, -6.25]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[3.5, 0.15, 0.1]} />
        <meshStandardMaterial color={baseboardColor} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[7.95, 0.08, 3.25]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[9.5, 0.15, 0.1]} />
        <meshStandardMaterial color={baseboardColor} roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.08, 7.95]}>
        <boxGeometry args={[16, 0.15, 0.1]} />
        <meshStandardMaterial color={baseboardColor} roughness={0.3} metalness={0.4} />
      </mesh>

      <CeilingLight position={[-3, 7.9, -3]} />
      <CeilingLight position={[3, 7.9, -3]} />
      <CeilingLight position={[0, 7.9, 2]} />

      <Bookshelf position={[-7.5, 0, -5]} rotation={[0, Math.PI / 2, 0]} />
      <Plant position={[7, 0, -7]} />
      <Plant position={[-7, 0, 6]} />
      <WaterCooler position={[7, 0, 5]} />
    </group>
  );
}

function CeilingLight({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[1.2, 0.06, 0.4]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} />
      </mesh>
      <pointLight position={[0, -0.5, 0]} intensity={0.4} distance={8} color="#f5f0e0" />
    </group>
  );
}

function Bookshelf({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const shelfColor = "#3a3a4e";
  const bookColors = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6", "#1abc9c", "#e67e22", "#34495e"];

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[0.3, 3, 1.6]} />
        <meshStandardMaterial color={shelfColor} roughness={0.3} metalness={0.5} />
      </mesh>

      {[0.4, 1.0, 1.6, 2.2].map((y, si) => (
        <group key={si}>
          <mesh position={[0.05, y, 0]}>
            <boxGeometry args={[0.28, 0.03, 1.5]} />
            <meshStandardMaterial color={shelfColor} roughness={0.3} metalness={0.5} />
          </mesh>
          {[-0.5, -0.25, 0, 0.25, 0.45].map((z, bi) => (
            <mesh key={bi} position={[0.05, y + 0.18, z]} castShadow>
              <boxGeometry args={[0.18, 0.3, 0.14]} />
              <meshStandardMaterial color={bookColors[(si * 5 + bi) % bookColors.length]} roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Plant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.25, 0.6, 8]} />
        <meshStandardMaterial color="#555" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.1, 8]} />
        <meshStandardMaterial color="#4a3728" roughness={0.9} />
      </mesh>

      <mesh position={[0, 0.85, 0]} castShadow>
        <sphereGeometry args={[0.35, 8, 8]} />
        <meshStandardMaterial color="#2d6a2d" roughness={0.8} />
      </mesh>
      <mesh position={[0.15, 1.1, 0.1]} castShadow>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color="#3a8a3a" roughness={0.8} />
      </mesh>
      <mesh position={[-0.1, 1.0, -0.12]} castShadow>
        <sphereGeometry args={[0.22, 8, 8]} />
        <meshStandardMaterial color="#267326" roughness={0.8} />
      </mesh>
    </group>
  );
}

function WaterCooler({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[0.4, 1.0, 0.35]} />
        <meshStandardMaterial color="#e0e0e0" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.5, 8]} />
        <meshStandardMaterial color="#a0d8f0" transparent opacity={0.6} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial color="#a0d8f0" transparent opacity={0.6} roughness={0.1} />
      </mesh>
    </group>
  );
}
