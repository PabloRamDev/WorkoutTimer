import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import WorkoutCard from "./workout-card";
import { workout } from "@/types/workout";


export default function WorkoutsList({workouts}: {workouts: workout[]}) {


  return (
    <ScrollView contentContainerStyle={settingsCardListStyles.container}>
      {workouts.map((item) => {
        return <WorkoutCard key={item.id} settings={item.settings} workoutName={item.name}/>;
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