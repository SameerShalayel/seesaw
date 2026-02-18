import * as THREE from "three";
import { useRef, useCallback, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls, OrbitControls } from "@react-three/drei";
import { useChat } from "@/lib/stores/useChat";
import { useGame, getModelRobotPosition } from "@/lib/stores/useGame";

const SPEED = 5;
const ROOM_BOUNDS_X = 7;
const ROOM_BOUNDS_Z_MIN = -7;
const ROOM_BOUNDS_Z_MAX = 7;
const PLAYER_RADIUS = 0.3;
const INTERACT_DISTANCE = 3;

const MANAGER_ROOM_X_MIN = 8;
const MANAGER_ROOM_X_MAX = 15.5;
const MANAGER_ROOM_Z_MIN = -6.5;
const MANAGER_ROOM_Z_MAX = 0.5;
const DOOR_Z_MIN = -4.5;
const DOOR_Z_MAX = -1.5;

const VAULT_POSITION = new THREE.Vector3(15.2, 0, -6);
const VAULT_INTERACT_DISTANCE = 3;

const MANAGER_DOOR_POSITION = new THREE.Vector3(7.92, 0, -3);
const MANAGER_DOOR_INTERACT_DISTANCE = 3;

export function Player() {
  const playerRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<any>(null);
  const [, getKeys] = useKeyboardControls();
  const lastInteractTime = useRef(0);
  const wasInManager = useRef(false);

  const getNearestRobot = useCallback(() => {
    if (!playerRef.current) return null;
    const playerPos = playerRef.current.position;
    const models = useGame.getState().models;

    let nearest: string | null = null;
    let minDist = Infinity;

    for (const model of models) {
      const pos = getModelRobotPosition(model.index);
      const dist = playerPos.distanceTo(new THREE.Vector3(...pos));
      if (dist < INTERACT_DISTANCE && dist < minDist) {
        minDist = dist;
        nearest = model.id;
      }
    }
    return nearest;
  }, []);

  useFrame((_, delta) => {
    if (!playerRef.current) return;

    const keys = getKeys();
    const chatState = useChat.getState();

    const gameState = useGame.getState();

    if (keys.interact) {
      const now = Date.now();
      if (now - lastInteractTime.current > 500) {
        lastInteractTime.current = now;
        if (chatState.isOpen) {
          chatState.closeChat();
        } else if (gameState.vaultOpen) {
          gameState.closeVault();
        } else if (gameState.managerKeypadOpen) {
          gameState.closeManagerKeypad();
        } else {
          const playerPos = playerRef.current.position;
          const distToVault = playerPos.distanceTo(VAULT_POSITION);
          if (distToVault < VAULT_INTERACT_DISTANCE) {
            gameState.openVault();
          } else {
            const nearRobot = getNearestRobot();
            if (nearRobot) {
              chatState.openChat(nearRobot);
            }
          }
        }
      }
    }

    const playerPos = playerRef.current.position;
    const distToDoor = playerPos.distanceTo(MANAGER_DOOR_POSITION);
    const nearDoor = distToDoor < MANAGER_DOOR_INTERACT_DISTANCE;
    if (nearDoor && gameState.managerDoorLocked && !gameState.managerKeypadOpen && !chatState.isOpen && !gameState.vaultOpen) {
      gameState.openManagerKeypad();
    }
    if (!nearDoor && gameState.managerKeypadOpen) {
      gameState.closeManagerKeypad();
    }

    if (!chatState.isOpen && !gameState.vaultOpen && !gameState.managerKeypadOpen) {
      const direction = new THREE.Vector3();

      if (keys.forward) direction.z -= 1;
      if (keys.back) direction.z += 1;
      if (keys.left) direction.x -= 1;
      if (keys.right) direction.x += 1;

      if (direction.length() > 0) {
        direction.normalize().multiplyScalar(SPEED * delta);
        const newX = playerRef.current.position.x + direction.x;
        const newZ = playerRef.current.position.z + direction.z;

        let clampedX = newX;
        let clampedZ = newZ;

        const managerLocked = useGame.getState().managerDoorLocked;
        const isInDoorwayZ = newZ >= DOOR_Z_MIN + PLAYER_RADIUS && newZ <= DOOR_Z_MAX - PLAYER_RADIUS;
        const isInManagerX = newX >= MANAGER_ROOM_X_MIN - PLAYER_RADIUS;
        const canEnterManager = !managerLocked && isInDoorwayZ;

        if (isInManagerX) {
          if (managerLocked) {
            clampedX = Math.min(newX, ROOM_BOUNDS_X - PLAYER_RADIUS);
            clampedZ = THREE.MathUtils.clamp(newZ, ROOM_BOUNDS_Z_MIN + PLAYER_RADIUS, ROOM_BOUNDS_Z_MAX - PLAYER_RADIUS);
          } else {
            clampedX = THREE.MathUtils.clamp(newX, MANAGER_ROOM_X_MIN - PLAYER_RADIUS, MANAGER_ROOM_X_MAX - PLAYER_RADIUS);
            clampedZ = THREE.MathUtils.clamp(newZ, MANAGER_ROOM_Z_MIN + PLAYER_RADIUS, MANAGER_ROOM_Z_MAX - PLAYER_RADIUS);
          }
        } else {
          const maxX = canEnterManager ? MANAGER_ROOM_X_MAX - PLAYER_RADIUS : ROOM_BOUNDS_X - PLAYER_RADIUS;
          clampedX = THREE.MathUtils.clamp(newX, -ROOM_BOUNDS_X + PLAYER_RADIUS, maxX);
          clampedZ = THREE.MathUtils.clamp(newZ, ROOM_BOUNDS_Z_MIN + PLAYER_RADIUS, ROOM_BOUNDS_Z_MAX - PLAYER_RADIUS);
        }

        playerRef.current.position.x = clampedX;
        playerRef.current.position.z = clampedZ;

        const angle = Math.atan2(direction.x, direction.z);
        playerRef.current.rotation.y = angle;
      }
    }

    if (orbitRef.current && playerRef.current) {
      const playerPos = playerRef.current.position;
      const px = playerPos.x;
      const playerInManager = px >= MANAGER_ROOM_X_MIN;
      const justEntered = playerInManager && !wasInManager.current;
      const justLeft = !playerInManager && wasInManager.current;
      wasInManager.current = playerInManager;

      const cam = orbitRef.current.object;
      const CEIL_LIMIT = 7.5;

      if (justEntered) {
        const targetPos = new THREE.Vector3(playerPos.x, playerPos.y + 1, playerPos.z);
        orbitRef.current.target.copy(targetPos);
        cam.position.set(playerPos.x + 2, 5, playerPos.z + 5);
        orbitRef.current.update();
      } else if (justLeft) {
        const targetPos = new THREE.Vector3(playerPos.x, playerPos.y + 1, playerPos.z);
        orbitRef.current.target.copy(targetPos);
        cam.position.set(playerPos.x, 5, playerPos.z + 6);
        orbitRef.current.update();
      } else {
        const lerpSpeed = playerInManager ? 0.15 : 0.1;
        orbitRef.current.target.lerp(
          new THREE.Vector3(playerPos.x, playerPos.y + 1, playerPos.z),
          lerpSpeed
        );
        orbitRef.current.update();
      }

      if (playerInManager) {
        cam.position.x = THREE.MathUtils.clamp(cam.position.x, MANAGER_ROOM_X_MIN + 1, MANAGER_ROOM_X_MAX + 1);
        cam.position.z = THREE.MathUtils.clamp(cam.position.z, MANAGER_ROOM_Z_MIN, MANAGER_ROOM_Z_MAX);
      } else {
        cam.position.x = THREE.MathUtils.clamp(cam.position.x, -6.5, 7);
        cam.position.z = THREE.MathUtils.clamp(cam.position.z, -6.5, 6.5);
      }
      cam.position.y = THREE.MathUtils.clamp(cam.position.y, 1, CEIL_LIMIT);
    }
  });

  return (
    <>
      <OrbitControls
        ref={orbitRef}
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={10}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 1, 2]}
      />
      <group ref={playerRef} position={[0, 0, 2]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[0.4, 0.5, 0.3]} />
          <meshStandardMaterial color="#e74c3c" />
        </mesh>

        <mesh position={[0, 0.95, 0]} castShadow>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          <meshStandardMaterial color="#e8b88a" />
        </mesh>

        <mesh position={[-0.15, 0.25, 0]} castShadow>
          <boxGeometry args={[0.12, 0.35, 0.12]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
        <mesh position={[0.15, 0.25, 0]} castShadow>
          <boxGeometry args={[0.12, 0.35, 0.12]} />
          <meshStandardMaterial color="#2c3e50" />
        </mesh>
      </group>
    </>
  );
}
