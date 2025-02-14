import { workoutSettings } from "@/lib/workout-settings";
import { workoutSettingsState} from "@/types/settings-card";
import { create } from "zustand";

interface newWorkoutStore {
  settings: workoutSettingsState[];
  isUpdated: boolean;
  setIsUpdated: (value: boolean) => void; 
  setSettings: (newSettings: workoutSettingsState[]) => void;
  updateSettings: (id: number, updatedItem: workoutSettingsState) => void;
}

export const useNewWorkoutStore = create<newWorkoutStore>()((set) => ({
  settings: workoutSettings.filter(item => item.id !== 7),
  isUpdated: false,
  setIsUpdated: (value) => set((state) => ({isUpdated: value})),
  setSettings: (newSettings) => 
    set((state) => ({
      settings: newSettings
    })),
  updateSettings: (id, updatedItem) =>
    set((state) => ({
      settings: state.settings.map((item) =>
        item.id === id ? updatedItem : item
      ),
      isUpdated: true
    })),
}));
