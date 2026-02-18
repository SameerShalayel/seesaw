import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useChat } from "@/lib/stores/useChat";

interface RobotProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  robotId: string;
  label?: string;
}

export function Robot({ position, rotation = [0, 0, 0], color = "#4fc3f7", robotId, label: labelProp }: RobotProps) {
  const antennaRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const label = labelProp || robotId;

  const handleClick = () => {
    const chatState = useChat.getState();
    if (chatState.isOpen) {
      chatState.closeChat();
    } else {
      chatState.openChat(robotId);
    }
  };

  useFrame((state) => {
    if (antennaRef.current) {
      antennaRef.current.position.y = 1.55 + Math.sin(state.clock.elapsedTime * 3) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={rotation} userData={{ robotId }} onClick={handleClick}>
      <Html position={[0, 2.5, 0]} center distanceFactor={8} style={{ pointerEvents: "none" }}>
        <div style={{
          background: "rgba(0,0,0,0.7)",
          color: color,
          padding: "4px 12px",
          borderRadius: "8px",
          fontSize: "13px",
          fontWeight: "bold",
          whiteSpace: "nowrap",
          textAlign: "center",
          border: `1px solid ${color}`,
          fontFamily: "Inter, sans-serif",
        }}>
          {label}
        </div>
      </Html>
      <RobotChair />

      <group position={[0, 0.65, 0]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.45, 0.5, 0.35]} />
          <meshStandardMaterial color="#666" metalness={0.6} roughness={0.3} />
        </mesh>

        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.4, 0.15, 0.3]} />
          <meshStandardMaterial color="#555" metalness={0.6} roughness={0.3} />
        </mesh>

        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color="#888" metalness={0.7} roughness={0.2} />
        </mesh>

        <mesh position={[-0.08, 1.03, 0.151]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[0.08, 1.03, 0.151]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
        </mesh>

        <mesh ref={antennaRef} position={[0, 1.2, 0]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.15, 6]} />
          <meshStandardMaterial color="#aaa" metalness={0.8} />
        </mesh>
        <mesh position={[0, 1.3, 0]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="red" emissive="red" emissiveIntensity={0.5} />
        </mesh>

        <mesh position={[-0.32, 0.55, 0]} castShadow>
          <boxGeometry args={[0.12, 0.45, 0.12]} />
          <meshStandardMaterial color="#777" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[-0.32, 0.28, 0]} castShadow>
          <boxGeometry args={[0.14, 0.1, 0.14]} />
          <meshStandardMaterial color="#999" metalness={0.7} roughness={0.2} />
        </mesh>

        <mesh position={[0.32, 0.55, 0]} castShadow>
          <boxGeometry args={[0.12, 0.45, 0.12]} />
          <meshStandardMaterial color="#777" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0.32, 0.28, 0]} castShadow>
          <boxGeometry args={[0.14, 0.1, 0.14]} />
          <meshStandardMaterial color="#999" metalness={0.7} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function RobotChair() {
  const chairColor = "#2a2a3e";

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
        <meshStandardMaterial color="#444" />
      </mesh>
      <mesh position={[0.18, 0.22, -0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#444" />
      </mesh>
      <mesh position={[-0.18, 0.22, 0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#444" />
      </mesh>
      <mesh position={[0.18, 0.22, 0.18]} castShadow>
        <boxGeometry args={[0.05, 0.44, 0.05]} />
        <meshStandardMaterial color="#444" />
      </mesh>
    </group>
  );
}
