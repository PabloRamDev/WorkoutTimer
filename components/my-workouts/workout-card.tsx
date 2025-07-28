import React from "react";
import {
  View,
  Text,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputChangeEventData,
  Pressable,
} from "react-native";
import { Image, ImageSource } from "expo-image";
import { settingsCardProps } from "@/types/settings-card";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { MaterialIcons } from "@expo/vector-icons";
import IconPressable from "../index/icon-pressable";
import { useTranslation } from "react-i18next";

export default function WorkoutCard({
  workoutName,
  settings,
  onStart,
  onEdit,
  onDelete,
}: {
  workoutName: string;
  settings: settingsCardProps[];
  onStart: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {

  const {t} = useTranslation();

  return (
    <View style={settingsCardStyle.mainContainer}>
      <View style={settingsCardStyle.headerSection}>
        <Text style={settingsCardStyle.titleText}>{workoutName}</Text>
        <View style={settingsCardStyle.headerActions}>
          <IconPressable
            icon="play-circle"
            onPress={onStart}
            size={24}
          />
            <IconPressable
            icon="edit"
            onPress={onEdit}
            size={24}
          />
          <IconPressable
            icon="delete"
            onPress={onDelete}
            size={24}
          />
        
        </View>
      </View>

      <View style={settingsCardStyle.textSection}>
        {settings.map((prop) => {
          return (
            <Text
              key={prop.title + workoutName}
              style={settingsCardStyle.settingText}
            >{`${t(`workoutSettings.${prop.title.toLowerCase()}`)} : ${prop.value}`}</Text>
          );
        })}
      </View>
    </View>
  );
}

const settingsCardStyle = StyleSheet.create({
  mainContainer: {
    padding: 16,
    width: "100%",
    flexDirection: "column",
    borderRadius: 12,
    backgroundColor: "#2B3035",
    gap: 4,
    height: "auto",
  },
  headerSection: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerActions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  titleText: {
    fontFamily: "Russo One",
    fontSize: 18,
    color: "#E6FD54",
  },
  textSection: {
    width: "100%",
  },
  settingText: {
    flex: 1,
    fontFamily: "Russo One",
    fontSize: 14,
    color: "#fff",
  },
  icon: {
    width: 40,
    height: 40,
  },
});
