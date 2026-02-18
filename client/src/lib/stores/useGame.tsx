import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "locked" | "ready" | "playing" | "ended";

export interface ModelInfo {
  id: string;
  name: string;
  index: number;
}

const ROBOT_COLORS = [
  "#4fc3f7", "#66bb6a", "#ff7043", "#ab47bc", "#ffa726",
  "#26c6da", "#ef5350", "#8d6e63", "#78909c", "#d4e157",
];

const DESK_START_Z = -1;
const DESK_SPACING = 3;
const ROOM_Z_MAX = 6.5;

export function getModelDeskPosition(index: number): [number, number, number] {
  const z = Math.min(DESK_START_Z + index * DESK_SPACING, ROOM_Z_MAX);
  return [-5.5, 0, z];
}

export function getModelRobotPosition(index: number): [number, number, number] {
  const z = Math.min(DESK_START_Z + index * DESK_SPACING, ROOM_Z_MAX);
  return [-6.8, 0, z];
}

export function getMaxModels(): number {
  return Math.floor((ROOM_Z_MAX - DESK_START_Z) / DESK_SPACING) + 1;
}

export function getModelColor(index: number): string {
  return ROBOT_COLORS[index % ROBOT_COLORS.length];
}

interface GameState {
  phase: GamePhase;
  managerDoorLocked: boolean;
  managerKeypadOpen: boolean;
  vaultOpen: boolean;
  models: ModelInfo[];
  
  unlock: () => void;
  start: () => void;
  restart: () => void;
  end: () => void;
  logout: () => void;
  unlockManagerDoor: () => void;
  openManagerKeypad: () => void;
  closeManagerKeypad: () => void;
  openVault: () => void;
  closeVault: () => void;
  fetchModels: () => void;
}

export const useGame = create<GameState>()(
  subscribeWithSelector((set) => ({
    phase: "locked",
    managerDoorLocked: true,
    managerKeypadOpen: false,
    vaultOpen: false,
    models: [],
    
    unlock: () => {
      set((state) => {
        if (state.phase === "locked") {
          return { phase: "playing" };
        }
        return {};
      });
    },

    start: () => {
      set((state) => {
        if (state.phase === "ready") {
          return { phase: "playing" };
        }
        return {};
      });
    },
    
    restart: () => {
      set(() => ({ phase: "locked", managerDoorLocked: true }));
    },
    
    end: () => {
      set((state) => {
        if (state.phase === "playing") {
          return { phase: "ended" };
        }
        return {};
      });
    },

    logout: () => {
      set(() => ({ phase: "locked", managerDoorLocked: true }));
    },

    unlockManagerDoor: () => {
      set(() => ({ managerDoorLocked: false, managerKeypadOpen: false }));
    },

    openManagerKeypad: () => {
      set(() => ({ managerKeypadOpen: true }));
    },

    closeManagerKeypad: () => {
      set(() => ({ managerKeypadOpen: false }));
    },

    openVault: () => {
      set(() => ({ vaultOpen: true }));
    },

    closeVault: () => {
      fetch("/api/models")
        .then(r => r.json())
        .then((data: ModelInfo[]) => set({ vaultOpen: false, models: data }))
        .catch(() => set({ vaultOpen: false }));
    },

    fetchModels: () => {
      fetch("/api/models")
        .then(r => r.json())
        .then((data: ModelInfo[]) => set({ models: data }))
        .catch(() => {});
    },
  }))
);
