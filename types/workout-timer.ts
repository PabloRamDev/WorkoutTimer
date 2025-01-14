import { workoutSettingsState } from "./settings-card"

export enum workoutTimerStatus {
    "RUNNING" = "RUNNING",
    "PAUSED" = "PAUSED"
}

export enum workoutTimerBackground {
    "REST" = "#75FB95",
    "WORK" = "#E6FD54",
    "DANGER" = "#EC4754",
    "REST-BLUE" = "#63D6FB"
}

export type currentInterval = {
    index: number,
    item: workoutSettingsState | null,
    time: number,
    status: workoutTimerStatus,
    backgroundColor: workoutTimerBackground
}



