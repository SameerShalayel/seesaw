import * as THREE from "three";

interface HumanDeveloperProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export function HumanDeveloper({ position, rotation = [0, 0, 0] }: HumanDeveloperProps) {
  const skinColor = "#e8b88a";
  const shirtColor = "#2563eb";
  const pantsColor = "#1e3a5f";
  const hairColor = "#3a2a1a";

  return (
    <group position={position} rotation={rotation}>
      <Chair />

      <group position={[0, 0.65, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.4, 0.5, 0.3]} />
          <meshStandardMaterial color={shirtColor} />
        </mesh>

        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.35, 0.15, 0.3]} />
          <meshStandardMaterial color={pantsColor} />
        </mesh>

        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.25, 0.28, 0.25]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>

        <mesh position={[0, 1.18, 0]} castShadow>
          <boxGeometry args={[0.27, 0.1, 0.26]} />
          <meshStandardMaterial color={hairColor} />
        </mesh>

        <mesh position={[-0.3, 0.55, 0]} castShadow>
          <boxGeometry args={[0.15, 0.45, 0.15]} />
          <meshStandardMaterial color={shirtColor} />
        </mesh>
        <mesh position={[-0.3, 0.28, 0]} castShadow>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>

        <mesh position={[0.3, 0.55, 0]} castShadow>
          <boxGeometry args={[0.15, 0.45, 0.15]} />
          <meshStandardMaterial color={shirtColor} />
        </mesh>
        <mesh position={[0.3, 0.28, 0]} castShadow>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>
    </group>
  );
}

function Chair() {
  const chairColor = "#1a1a2e";

  return (
    <group>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.45, 0.05, 0.45]} />
        <meshStandardMaterial color={chairColor} />
      </mesh>

      <mesh position={[0, 0.75, -0.2]} castShadow>
        <boxGeometry args={[0.45, 0.6, 0.05]} />
        <meshStandardMaterial color={chairColor} />
      </mesh>

      <mesh position={[-0.18, 0.22, -0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0.18, 0.22, -0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[-0.18, 0.22, 0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0.18, 0.22, 0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#333" />
      </mesh>
    </group>
  );
}
