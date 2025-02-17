import { useEffect } from "react";

import { getAllWorkouts, getWorkoutById } from "@/db/queries"; // Replace with your actual API import
import { workoutSettings } from "@/lib/workout-settings";
import { workoutSettingsState } from "@/types/settings-card";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";

export function useWorkoutSettings() {
  const { setSettings, isUpdated, setIsUpdated } = useWorkoutSettingsStore();

    const getWorkoutValues = async () => {
      const data = await getWorkoutById(1);
      const workouts = await getAllWorkouts();

      console.log(workouts)

      const newWorkoutSettings = workoutSettings.map((item) => {
        if (data) {
          const newValue = data.find(
            (values) => values.workoutValues.settingsId === item.id
          );
          const isNotDefault = data.some(
            (values) =>
              values.workoutValues.settingsId === item.id &&
              values.workoutValues.value !== item.value
          );

          if (isNotDefault) {
            setIsUpdated(isNotDefault);
          }
          return {
            ...item,
            value: newValue?.workoutValues.value,
          };
        }
      });
      setSettings(
        newWorkoutSettings.filter(
          (setting) => setting?.id !== 7
        ) as workoutSettingsState[]
      );
    };

    return { getWorkoutValues }

}
