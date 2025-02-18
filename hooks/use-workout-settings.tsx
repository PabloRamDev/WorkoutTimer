import { useEffect } from "react";

import { getAllWorkouts, getUserWorkouts, getWorkoutById } from "@/db/queries"; // Replace with your actual API import
import { workoutSettings } from "@/lib/workout-settings";
import { workoutSettingsState } from "@/types/settings-card";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";

export function useWorkoutSettings() {
  const { setSettings, isUpdated, setIsUpdated } = useWorkoutSettingsStore();

    const getWorkoutValues = async (id?: number) => {
      const data = await getWorkoutById(id ? id: 1);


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

    const getUserWorkoutsValues = async () => {

      const userWorkouts = await getAllWorkouts(true);

      let workoutWithValues = [];
    
      // return userWorkouts.map(async (workout) => {
      //   const userWorkoutValues = await getWorkoutById(workout.id)

      //   const workoutWithSettings = workoutSettings.map(setting => {
      //     const newValue = userWorkoutValues.find(
      //       (values) => values.workoutValues.settingsId === setting.id
      //     );

      //     return {
      //       ...setting,
      //       value: newValue?.workoutValues.value
      //     }

      //   })

      //   return {
      //     ...workout,
      //     settings: workoutWithSettings
      //   }

      // })
      
      for (const workout of userWorkouts){
        const userWorkoutValues = await getWorkoutById(workout.id)

        const workoutWithSettings = workoutSettings.map(setting => {
          const newValue = userWorkoutValues.find(
            (values) => values.workoutValues.settingsId === setting.id
          );


            const {value,...rest} = setting; 
            const res = {...rest, value: newValue?.workoutValues.value}
            return res
          
        })
        workoutWithValues.push({
          ...workout,
        settings: workoutWithSettings.filter(item => item.id !==7)
        })
        
      }
      
      return workoutWithValues
    };


    return { getWorkoutValues, getUserWorkoutsValues }

}
