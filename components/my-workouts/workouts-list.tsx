import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import WorkoutCard from "./workout-card";
import { workout } from "@/types/workout";
import { useWorkoutSettings } from "@/hooks/use-workout-settings";
import { useRouter } from "expo-router";


export default function WorkoutsList({workouts}: {workouts: workout[]}) {

  const {setWorkoutTimer} = useWorkoutSettings()
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={settingsCardListStyles.container}>
      {workouts.map((item) => {
        return <WorkoutCard key={item.id} settings={item.settings} workoutName={item.name} onStart={() => {
          setWorkoutTimer(item.settings)
          router.push("/(timer)/timer")

        }
        }/>;
      })}
    </ScrollView>
  );
}

const settingsCardListStyles = StyleSheet.create({
    container: {
        flexGrow:1,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        gap: 8,
    }
}) 