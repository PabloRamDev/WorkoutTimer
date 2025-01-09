import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { MaterialIcons } from "@expo/vector-icons";
import React, { PropsWithChildren } from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import dayjs from "dayjs";
import { workoutSettingValueEnum } from "@/types/settings-card";
import duration from "dayjs/plugin/duration";
import { Link } from "expo-router";

type mainActionButtonProps = PropsWithChildren<{
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  callback: () => void;
}>;

export default function MainActionButton({
  title,
  icon,
  callback,
}: mainActionButtonProps) {
  dayjs.extend(duration);
  const { settings } = useWorkoutSettingsStore();
  const timeBasedSettings = settings.filter(
    (setting) =>
      setting.valueType === workoutSettingValueEnum.TIME && setting.id !== 1
  );
  const cycles = settings.find((setting) => setting.id === 4);
  const sets = settings.find((setting) => setting.id === 5);

  const getTotalTime = () => {
    const totalSeconds = timeBasedSettings.reduce(
      (acc, cv) => acc + cv.value,
      0
    );
    if (cycles && sets) {
      return dayjs
        .duration(totalSeconds * cycles?.value * sets?.value, "seconds")
        .format("mm:ss");
    }

    return dayjs.duration(totalSeconds, "seconds").format("mm:ss");
  };

  return (
    <Link href="/timer" asChild>
      <Pressable onPress={callback} style={mainActionButtonStyles.container}>
        <View style={mainActionButtonStyles.textContainer}>
          <View style={mainActionButtonStyles.titleSection}>
            <Text style={mainActionButtonStyles.titleText}>{title}</Text>
            <MaterialIcons name={icon} size={24} color="#1D2126" />
          </View>
          <Text
            style={mainActionButtonStyles.subtitleText}
          >{`${getTotalTime()} • ${
            cycles && sets ? cycles?.value * sets?.value : ""
          } intervals ${
            sets?.value !== 1 ? `• ${sets?.value} sets` : ""
          }`}</Text>
        </View>
      </Pressable>
    </Link>
  );
}

const mainActionButtonStyles = StyleSheet.create({
  container: {
    height: 82,
    borderRadius: 9999,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E6FD54",
  },
  textContainer: {
    flex: 1,
    width: "auto",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  titleSection: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  titleText: {
    fontFamily: "Russo One",
    fontSize: 28,
    color: "#1D2126",
    lineHeight: 28,
  },
  subtitleText: {
    fontFamily: "Russo One",
    fontSize: 12,
    color: "#1D2126",
  },
});
