import { workoutSettings } from "@/lib/workout-settings";
import { workoutSettingsState, workoutSettingValueEnum } from "@/types/settings-card";
import { workoutTimerBackground } from "@/types/workout-timer";
import { create } from "zustand";

interface WorkoutSettingsStore {
  settings: workoutSettingsState[];
  setSettings: (newSettings: workoutSettingsState[]) => void;
  updateSettings: (id: number, updatedItem: workoutSettingsState) => void;
}

export const useWorkoutSettingsStore = create<WorkoutSettingsStore>()((set) => ({
  settings: workoutSettings.filter(item => item.id !== 7),
  setSettings: (newSettings) => 
    set((state) => ({
      settings: newSettings
    })),
  updateSettings: (id, updatedItem) =>
    set((state) => ({
      settings: state.settings.map((item) =>
        item.id === id ? updatedItem : item
      ),
    })),
}));
