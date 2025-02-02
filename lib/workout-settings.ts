import { workoutSettingValueEnum } from "@/types/settings-card"
import { workoutTimerBackground } from "@/types/workout-timer"

export const workoutSettings = [{
      id: 1,
      title: "Preparation",
      value: 10,
      icon: require("../assets/images/squat-icon.png"),
      iconDark: require("../assets/images/preparation-dark.png"),
      valueType: workoutSettingValueEnum.TIME,
      backgroundColor: workoutTimerBackground["REST-BLUE"]
    },
    {
      id: 2,
      title: "Work",
      value: 10,
      icon: require("../assets/images/work-icon.png"),
      iconDark: require("../assets/images/workout-icon-dark.png"),
      valueType: workoutSettingValueEnum.TIME,
      backgroundColor: workoutTimerBackground["WORK"]
    },
    {
      id: 3,
      title: "Rest",
      value: 10,
      icon: require("../assets/images/rest.png"),
      iconDark: require("../assets/images/rest-dark.png"),
      valueType: workoutSettingValueEnum.TIME,
      backgroundColor: workoutTimerBackground["REST"]
    },
    {
      id: 4,
      title: "Cycles",
      value: 8,
      icon: require("../assets/images/cycle.png"),
      valueType: workoutSettingValueEnum.MULTIPLICATOR,
    },
    {
      id: 5,
      title: "Sets",
      value: 1,
      icon: require("../assets/images/set.png"),
      valueType: workoutSettingValueEnum.MULTIPLICATOR,
    },
    {
      id: 6,
      title: "Rest Between Sets",
      value: 10,
      icon: require("../assets/images/rest-between-sets.png"),
      iconDark: require("../assets/images/rest-between-sets-dark.png"),
      valueType: workoutSettingValueEnum.TIME,
      backgroundColor: workoutTimerBackground["REST"]
    },
    {
      id: 7,
      title: "Finish",
      value: 0,
      icon: require("../assets/images/rest-between-sets.png"),
      iconDark: require("../assets/images/rest-between-sets-dark.png"),
      valueType: workoutSettingValueEnum.TIME,
      backgroundColor: workoutTimerBackground["DANGER"]
    }]