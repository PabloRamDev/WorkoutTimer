

import { getActiveWorkout, getAllWorkouts, getWorkoutById, getWorkoutNameById } from "@/db/queries"; // Replace with your actual API import
import { workoutSettings } from "@/lib/workout-settings";
import { workoutSettingsState, workoutSettingValueEnum } from "@/types/settings-card";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { deleteWorkout, setActivetWorkout } from "@/db/mutations";


export function useWorkoutSettings() {
  const { setSettings, setIsUpdated, setWorkoutName } = useWorkoutSettingsStore();
    const { setCurrentInterval, setWorkRestIntervals, setGlobalTimer } =
      useWorkoutTimerStore();

    const getWorkoutValues = async (id?: number) => {
      const activeWorkout = await getActiveWorkout();
      const data = await getWorkoutById(activeWorkout ? activeWorkout.id: 1);
      const workoutData = await getWorkoutNameById(activeWorkout ? activeWorkout.id: 1);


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
      if(workoutData){
        setWorkoutName(workoutData.name);
      }
      setSettings(
        newWorkoutSettings.filter(
          (setting) => setting?.id !== 7
        ) as workoutSettingsState[]
      );
    };

    const getUserWorkoutsValues = async () => {

      const userWorkouts = await getAllWorkouts(true);

      let workoutWithValues = [];
   
      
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

    const removeWorkout = async (workoutId: number) => {

      const activeWorkout = await getActiveWorkout()
      console.log(activeWorkout)

      if(activeWorkout?.id !== workoutId){
        await deleteWorkout(workoutId)
      }else{
        await setActivetWorkout(1,1);
        await deleteWorkout(workoutId);
      }

      return workoutId

    }

    const setWorkoutTimer = (settings: workoutSettingsState[]) => {

      const timeBasedSettings = 
            settings.filter(
              (setting) =>
                setting.valueType === workoutSettingValueEnum.TIME &&
                setting.id !== 1 &&
                setting.id !== 6
            )
      
        const preparation = settings[0];
      
        const cycles = settings[3];
        const sets = settings[4];
        const restBetweenSets = settings[5];
            
        const mainButtonCallback = async () => {
          const intervals = [preparation];
      
          for (let i = 0; i < sets.value; i++) {
            for (let j = 0; j < cycles.value; j++) {
              intervals.push(...timeBasedSettings);
            }
            if (sets.value > 1) {
              intervals.push(restBetweenSets);
            }
          }
          setCurrentInterval(preparation, 0);
          setWorkRestIntervals([
            ...intervals.filter(
              (item, index) => item.id !== 7 && index !== intervals.length - 1
            ),
            workoutSettings[6],
          ]);
          setGlobalTimer();
        };

        return mainButtonCallback();
    }


    return { getWorkoutValues, getUserWorkoutsValues, setWorkoutTimer, removeWorkout }

}
