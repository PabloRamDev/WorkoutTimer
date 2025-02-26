import { workoutSettings } from "@/lib/workout-settings";
import { workoutSettingsState, workoutSettingValueEnum } from "@/types/settings-card";
import { workoutTimerBackground } from "@/types/workout-timer";
import { create } from "zustand";

interface WorkoutSettingsStore {
  settings: workoutSettingsState[];
  workoutName: string;
  setWorkoutName: (workoutName: string) => void;
  currentWorkoutId: number;
  setCurrentWokroutId: (id:number) => void;
  isUpdated: boolean;
  setIsUpdated: (value: boolean) => void; 
  setSettings: (newSettings: workoutSettingsState[]) => void;
  updateSettings: (id: number, updatedItem: workoutSettingsState) => void;
}

export const useWorkoutSettingsStore = create<WorkoutSettingsStore>()((set) => ({
  settings: workoutSettings.filter(item => item.id !== 7),
  workoutName: "Set up your workout",
  setWorkoutName :(workoutName) => set((state) => ({
    workoutName: workoutName
  })) ,
  currentWorkoutId: 1,
  setCurrentWokroutId: (id) => set((state) => ({
    currentWorkoutId: id,
  })),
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
