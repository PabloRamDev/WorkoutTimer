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
import dayjs from "@/lib/dayjs";
import { Duration } from "dayjs/plugin/duration";
import { workoutSettings } from "@/lib/workout-settings";

interface WorkoutTimerStore {
  currentInterval: currentInterval | null;
  workRestIntervals: workoutSettingsState[] | [];
  globalTimer: {
    total: Duration;
    timer: Duration;
  };
  elapsedTime: number;
  setCurrentInterval: (interval: workoutSettingsState, index: number) => void;
  setWorkRestIntervals: (intervals: workoutSettingsState[]) => void;
  updateCurrentInterval: (status: workoutTimerStatus, time?: number) => void;
  setGlobalTimer: () => void;
  globalTimerCountDown: (seconds?: number) => void;
  currentTimerTimeUpdate: (seconds: number) => void;
  setElapsedTime: (number: number) => void;
}

export const useWorkoutTimerStore = create<WorkoutTimerStore>()((set) => ({
  currentInterval: null,
  workRestIntervals: [],
  globalTimer: { total: dayjs.duration(0, "seconds"), timer: dayjs.duration(0, "seconds") },
  elapsedTime: 0,
  setElapsedTime: (seconds: number) => 
    set(state => ({elapsedTime: state.elapsedTime += seconds}))
  ,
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
  updateCurrentInterval: (status) =>
    set((state) =>
      state.currentInterval !== null
        ? {
            currentInterval: {
              ...state.currentInterval,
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
      } else if (
        state.currentInterval && state.currentInterval.item?.id !== 7 &&
        state.currentInterval.time + seconds < 1
      ) {
        return {
          currentInterval: {
            index: state.currentInterval.index + 1,
            item: state.workRestIntervals[state.currentInterval.index + 1],
            time: state.workRestIntervals[state.currentInterval.index + 1]
              .value,
            status: state.currentInterval.status,
            backgroundColor:
              state.workRestIntervals[state.currentInterval.index + 1]
                .backgroundColor ?? workoutTimerBackground["REST"],
          },
        };
      } else if (state.currentInterval?.item?.id === 7){
        return {
        currentInterval: {
          ...state.currentInterval,
          status: workoutTimerStatus.PAUSED,
          time: 0,
          backgroundColor:
             workoutTimerBackground["DANGER"],
        }}
      } else {
        return state
      }
    }),
  setGlobalTimer: () =>
    set((state) => ({
      globalTimer: {
        total: dayjs.duration(
          state.workRestIntervals.reduce((acc, cv) => acc + cv.value, 0),
          "seconds"
        ),
        timer: dayjs.duration(
          state.workRestIntervals.reduce((acc, cv) => acc + cv.value, 0),
          "seconds"
        ),
      },
    })),
  globalTimerCountDown: (seconds) =>
    set((state) => ({
      globalTimer: {
        total: state.globalTimer.total ,
        timer: state.globalTimer?.timer?.subtract(seconds ?? 1, "second"),
      },
    })),
}));
