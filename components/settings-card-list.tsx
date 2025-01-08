import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import SettingsCard from "./settings-card";
import { ImageSource } from "expo-image";
import { workoutSettingsDataType } from "@/types/settings-card";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";


export default function SettingsCardList() {

  const { settings } = useWorkoutSettingsStore();

  console.log(settings)
  return (
    <ScrollView contentContainerStyle={settingsCardListStyles.container}>
      {settings.map((item: workoutSettingsDataType) => {
        return <SettingsCard id={item.id} key={item.id} title={item.title} icon={item.icon} value={item.value} valueType={item.valueType}/>;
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