import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import SettingsCard from "./settings-card";
import { ImageSource } from "expo-image";

const workoutSettingsData = [
  {
    id: 1,
    title: "Preparation",
    icon: require("../assets/images/squat-icon.png"),
    value: 10
  },
  {
    id: 2,
    title: "Work",
    icon: require("../assets/images/work-icon.png"),
    value: 10
  },
];

type workoutSettingsData = {
  id: number;
  title: string;
  icon: ImageSource;
  value: number;
  valueType?: string
};

export default function SettingsCardList() {
  return (
    <ScrollView contentContainerStyle={settingsCardListStyles.container}>
      {workoutSettingsData.map((item: workoutSettingsData) => {
        return <SettingsCard key={item.id} title={item.title} icon={item.icon} value={item.value} />;
      })}
    </ScrollView>
  );
}

const settingsCardListStyles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    }
}) 