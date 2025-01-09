import { workoutSettingsState, workoutSettingValueEnum } from "@/types/settings-card";
import { workoutTimerStatus, currentInterval } from "@/types/workout-timer";
import { create } from "zustand";

interface WorkoutTimerStore {

    currentInterval: currentInterval | null,
    workRestIntervals: workoutSettingsState[] | [],
    setCurrentInterval: (interval: workoutSettingsState, index: number) => void,
    updateCurrentInterval: (time: number, status: workoutTimerStatus) => void;
    updateWorkRestIntervals: (id: number) => void;
}

export const useWorkoutTimerStore = create<WorkoutTimerStore>()((set) => ({

    currentInterval: null,
    workRestIntervals: [],

    setCurrentInterval: (interval, index) => set((state) => ({
        currentInterval: {
            index: index,
            item: interval,
            time: interval.value,
            status: workoutTimerStatus.RUNNING
        }
    })),
    updateCurrentInterval: (time, status) => set((state) => (
        state.currentInterval !== null ? {
        currentInterval: {...state.currentInterval, time: time, status: status },
        
    } : {}

    )),
    updateWorkRestIntervals: (id) => set((state) => ({
        workRestIntervals: state.workRestIntervals?.filter(item => item.id !== id)
    }))
 
}));
