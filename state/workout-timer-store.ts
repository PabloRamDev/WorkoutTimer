import { workoutSettingsState, workoutSettingValueEnum } from "@/types/settings-card";
import { workoutTimerStatus, currentInterval } from "@/types/workout-timer";
import { create } from "zustand";
import dayjs from "dayjs";

interface WorkoutTimerStore {

    currentInterval: currentInterval | null,
    workRestIntervals: workoutSettingsState[] | [],
    globalTimer: string,
    setCurrentInterval: (interval: workoutSettingsState, index: number) => void,
    setWorkRestIntervals: (intervals: workoutSettingsState[]) => void,
    updateCurrentInterval: (time: number, status: workoutTimerStatus) => void;
    setGlobalTimer: () => void;
}

export const useWorkoutTimerStore = create<WorkoutTimerStore>()((set) => ({

    currentInterval: null,
    workRestIntervals: [],
    globalTimer: "",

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
    setWorkRestIntervals: (intervals) => set((state) => ({
        workRestIntervals: intervals
    })),

    setGlobalTimer: () => set((state) => ({
        globalTimer: dayjs.duration(state.workRestIntervals.reduce((acc, cv) => acc + cv.value, 0), "seconds").format("hh:mm:ss")
}))
}));
