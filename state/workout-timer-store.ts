import {
  workoutSettingsState,
  workoutSettingValueEnum,
} from "@/types/settings-card";
import {
  workoutTimerStatus,
  currentInterval,
  workoutTimerBackground,
} from "@/types/workout-timer";
import { create } from "zustand";
import dayjs from "dayjs";
import { Duration } from "dayjs/plugin/duration";

interface WorkoutTimerStore {
  currentInterval: currentInterval | null;
  workRestIntervals: workoutSettingsState[] | [];
  globalTimer: Duration | null;
  setCurrentInterval: (interval: workoutSettingsState, index: number) => void;
  setWorkRestIntervals: (intervals: workoutSettingsState[]) => void;
  updateCurrentInterval: (time: number, status: workoutTimerStatus) => void;
  setGlobalTimer: () => void;
  globalTimerCountDown: () => void;
  currentTimerTimeUpdate: (
    seconds: number,
  ) => void;
}

export const useWorkoutTimerStore = create<WorkoutTimerStore>()((set) => ({
  currentInterval: null,
  workRestIntervals: [],
  globalTimer: null,

  setCurrentInterval: (interval, index) =>
    set((state) => ({
      currentInterval: {
        index: index,
        item: interval,
        time: interval.value,
        status: workoutTimerStatus.RUNNING,
        backgroundColor:
          interval.backgroundColor ?? workoutTimerBackground["REST"],
      },
    })),
  updateCurrentInterval: (time, status) =>
    set((state) =>
      state.currentInterval !== null
        ? {
            currentInterval: {
              ...state.currentInterval,
              time: time,
              status: status,
            },
          }
        : {}
    ),
  setWorkRestIntervals: (intervals) =>
    set((state) => ({
      workRestIntervals: intervals,
    })),
  currentTimerTimeUpdate: (seconds) =>
    set((state) => {
      if (state.currentInterval && state.currentInterval.time + seconds > 0) {
        return {
          currentInterval: {
            ...state.currentInterval,
            time: (state.currentInterval.time += seconds),
          },
        };
      } else if (state.currentInterval && state.currentInterval.time + seconds < 1) {
        return {
          currentInterval: {
            index: state.currentInterval.index + 1,
            item: state.workRestIntervals[state.currentInterval.index + 1],
            time: state.workRestIntervals[state.currentInterval.index + 1].value,
            status: workoutTimerStatus.RUNNING,
            backgroundColor: state.workRestIntervals[state.currentInterval.index + 1].backgroundColor ?? workoutTimerBackground["REST"] ,
          }
        }
      } else {
        return state;
      }
    }),
  setGlobalTimer: () =>
    set((state) => ({
      globalTimer: dayjs.duration(
        state.workRestIntervals.reduce((acc, cv) => acc + cv.value, 0),
        "seconds"
      ),
    })),
  globalTimerCountDown: () =>
    set((state) => ({
      globalTimer: state.globalTimer?.subtract(1, "second"),
    })),
}));
