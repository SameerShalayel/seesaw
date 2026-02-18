import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { KeyboardControls } from "@react-three/drei";
import "@fontsource/inter";
import { Room } from "./components/game/Room";
import { Desk } from "./components/game/Desk";
import { HumanDeveloper } from "./components/game/HumanDeveloper";
import { Robot } from "./components/game/Robot";
import { Player } from "./components/game/Player";
import { GameUI } from "./components/game/GameUI";
import { ChatBubble } from "./components/game/ChatBubble";
import { BackgroundJobs } from "./components/game/BackgroundJobs";
import { AutoTriggerPanel } from "./components/game/AutoTriggerPanel";
import { WallScreen } from "./components/game/WallScreen";
import { LogoutDoor } from "./components/game/LogoutDoor";
import { DoorEntry } from "./components/game/DoorEntry";
import { ManagerRoom } from "./components/game/ManagerRoom";
import { ManagerDoor } from "./components/game/ManagerDoor";
import { ManagerKeypadOverlay } from "./components/game/ManagerKeypadOverlay";
import { VaultSettingsDialog } from "./components/game/VaultSettingsDialog";
import { useGame, getModelDeskPosition, getModelRobotPosition, getModelColor } from "./lib/stores/useGame";

const controls = [
  { name: "forward", keys: ["ArrowUp", "KeyW"] },
  { name: "back", keys: ["ArrowDown", "KeyS"] },
  { name: "left", keys: ["ArrowLeft", "KeyA"] },
  { name: "right", keys: ["ArrowRight", "KeyD"] },
  { name: "interact", keys: ["KeyF"] },
];

function App() {
  const phase = useGame((s) => s.phase);
  const unlock = useGame((s) => s.unlock);
  const managerDoorLocked = useGame((s) => s.managerDoorLocked);
  const models = useGame((s) => s.models);
  const fetchModels = useGame((s) => s.fetchModels);

  useEffect(() => {
    fetchModels();
  }, [fetchModels]);

  if (phase === "locked") {
    return <DoorEntry onUnlock={unlock} />;
  }

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden" }}>
      <KeyboardControls map={controls}>
        <Canvas
          shadows
          camera={{
            position: [0, 5, 6],
            fov: 55,
            near: 0.1,
            far: 100,
          }}
          gl={{ antialias: true }}
        >
          <color attach="background" args={["#87CEEB"]} />

          <ambientLight intensity={0.4} />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <pointLight position={[0, 7, 0]} intensity={0.5} />

          <Suspense fallback={null}>
            <Room />

            <Desk position={[-5.5, 0, -4]} rotation={[0, -Math.PI / 2, 0]} />
            <HumanDeveloper position={[-6.8, 0, -4]} rotation={[0, Math.PI / 2, 0]} />

            {models.map((model) => (
              <group key={model.id}>
                <Desk position={getModelDeskPosition(model.index)} rotation={[0, -Math.PI / 2, 0]} />
                <Robot
                  position={getModelRobotPosition(model.index)}
                  rotation={[0, Math.PI / 2, 0]}
                  color={getModelColor(model.index)}
                  robotId={model.id}
                  label={model.name}
                />
              </group>
            ))}

            <WallScreen />
            <LogoutDoor />
            <ManagerDoor isLocked={managerDoorLocked} />
            <ManagerRoom />
            <Player />
          </Suspense>
        </Canvas>
      </KeyboardControls>
      <ManagerKeypadOverlay />
      <ChatBubble />
      <VaultSettingsDialog />
      <BackgroundJobs />
      <AutoTriggerPanel />
      <GameUI />
    </div>
  );
}

export default App;
