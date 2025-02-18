import { workoutSettingsState } from "./settings-card"


export type workout = {
   id: number,
   name: string,
   isActive: boolean,
   createdAt: string
   lastUsed: string,
   settings: workoutSettingsState[]
}