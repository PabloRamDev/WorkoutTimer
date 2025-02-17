import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import WorkoutCard from "./workout-card";
import { workout } from "@/types/workout";


export default function SettingsCardList(workouts: workout[]) {


  return (
    <ScrollView contentContainerStyle={settingsCardListStyles.container}>
      {workouts.map((item) => {
        return <WorkoutCard {...item.settings}/>;
      })}
    </ScrollView>
  );
}

const settingsCardListStyles = StyleSheet.create({
    container: {
      flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    }
}) 