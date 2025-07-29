import React, { PropsWithChildren, useMemo } from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import {
  workoutSettingValueEnum,
} from "@/types/settings-card";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import dayjs from "@/lib/dayjs";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";
import { useTranslation } from "react-i18next";


type mainActionButtonProps = PropsWithChildren<{
  title: string;
  icon?: keyof typeof MaterialIcons.glyphMap;
  callback: () => void;
}>;

export default function AddWorkoutButton({
  title,
  icon,
  callback
}: mainActionButtonProps) {
  const { settings, isUpdated, currentWorkoutId } = useWorkoutSettingsStore();
  const { setCurrentInterval, setWorkRestIntervals, setGlobalTimer } =
    useWorkoutTimerStore();
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });
  const {t} = useTranslation();

  const timeBasedSettings = useMemo(
    () =>
      settings.filter(
        (setting) =>
          setting.valueType === workoutSettingValueEnum.TIME &&
          setting.id !== 1 &&
          setting.id !== 6
      ),
    [settings]
  );

  const preparation = settings[0];

  const cycles = settings[3];
  const sets = settings[4];
  const restBetweenSets = settings[5];

  const totalTime = useMemo(() => {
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
  }, [timeBasedSettings, cycles, sets]);

  
  return (
      <Pressable
        onPress={callback}
        style={mainActionButtonStyles.container}
      >
        <View style={mainActionButtonStyles.textContainer}>
          <View style={mainActionButtonStyles.titleSection}>
            <Text style={mainActionButtonStyles.titleText}>{t(`features.addWorkout.${title}`)}</Text>
            {icon && <MaterialIcons name={icon} size={24} color="#1D2126" />}
    
          </View>
          <Text style={mainActionButtonStyles.subtitleText}>{`${totalTime} • ${
            cycles && sets ? cycles?.value * sets?.value : ""
          } ${t("home.intervals")} ${
            sets?.value !== 1 ? `• ${sets?.value} ${t("home.sets")}` : ""
          }`}</Text>
        </View>
      </Pressable>
  );
}

const mainActionButtonStyles = StyleSheet.create({
  container: {
    flex: 1,
    height: 82,
    borderRadius: 16,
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
