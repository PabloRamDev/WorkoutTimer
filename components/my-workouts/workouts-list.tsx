import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import WorkoutCard from "./workout-card";
import { workout } from "@/types/workout";
import { useWorkoutSettings } from "@/hooks/use-workout-settings";
import { useRouter } from "expo-router";
import { setActivetWorkout } from "@/db/mutations";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { getActiveWorkout } from "@/db/queries";

export default function WorkoutsList() {
  const { setWorkoutTimer, removeWorkout } = useWorkoutSettings();
  const { setCurrentWokroutId, setSettings, setWorkoutName } = useWorkoutSettingsStore();
  const router = useRouter();
  const [workouts, setWorkouts] = useState<any[]>([]);
  const { getUserWorkoutsValues } = useWorkoutSettings();

  useEffect(() => {
    const setUserWorkouts = async () => {
      const data = await getUserWorkoutsValues()
      setWorkouts(data)
    }

    setUserWorkouts()

  },[])


  return (
    <ScrollView contentContainerStyle={settingsCardListStyles.container}>
      {workouts.map((item) => {
        return (
          <WorkoutCard
            key={item.id}
            settings={item.settings}
            workoutName={item.name}
            onStart={async () => {
              const activeWorkout = await getActiveWorkout();
              setWorkoutTimer(item.settings);
              //set default workout disabled
              setActivetWorkout(activeWorkout ? activeWorkout.id : 1, 0);
              //set current workout Active
              setActivetWorkout(item.id, 1);
              setCurrentWokroutId(item.id);
              router.push("/(timer)/timer");
            }}

            onEdit={async () => {
              setCurrentWokroutId(item.id);
              setSettings(item.settings)
              //add setings
              setWorkoutName(item.name)
              router.push("/(add-workout)/edit-workout");

            }}

            onDelete={async () => {
              await removeWorkout(item.id).then((data) => setWorkouts(workouts.filter(item => item.id !== data)) )
            }}
          />
        );
      })}
    </ScrollView>
  );
}

const settingsCardListStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
});
