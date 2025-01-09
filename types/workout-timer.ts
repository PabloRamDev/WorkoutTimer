import { workoutSettingsState } from "./settings-card"

export enum workoutTimerStatus {
    "RUNNING" = "RUNNING",
    "PAUSED" = "PAUSED"
}

export type currentInterval = {
    index: number,
    item: workoutSettingsState | null,
    time: number,
    status: workoutTimerStatus
}


