import { ImageSource } from "expo-image"
import { workoutTimerBackground } from "./workout-timer";

export type settingsCardProps = {
    id: number,
    title: string,
    icon: ImageSource,
    value: number,
    valueType: workoutSettingValueEnum
}

export type workoutSettingsDataType = {
    id: number;
    title: string;
    icon: ImageSource;
    value: number;
    valueType: workoutSettingValueEnum
  };

export enum workoutSettingValueEnum {
    "TIME" = "TIME",
    "REPS" = "REPS",
    "MULTIPLICATOR" = "MULTIPLICATOR"
}

export type workoutSettingsState = {
    id: number;
    title: string,
    icon: ImageSource,
    iconDark?: ImageSource, 
    value: number,
    valueType: workoutSettingValueEnum;
    backgroundColor?: workoutTimerBackground;
}