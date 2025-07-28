import React, { PropsWithChildren, useMemo, useTransition } from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import { Link, router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import {
  workoutSettingsState,
  workoutSettingValueEnum,
} from "@/types/settings-card";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import dayjs from "@/lib/dayjs";
import { workoutSettings } from "@/lib/workout-settings";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";
import { and, eq } from "drizzle-orm";
import { useTranslation } from "react-i18next";

type mainActionButtonProps = PropsWithChildren<{
  title: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}>;

export default function MainActionButton({
  title,
  icon,
}: mainActionButtonProps) {
  const { settings, isUpdated, currentWorkoutId } = useWorkoutSettingsStore();
  const { setCurrentInterval, setWorkRestIntervals, setGlobalTimer } =
    useWorkoutTimerStore();
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });
  const {t} = useTranslation();

  const updateDefaultWorkoutValues = async (
    settings: workoutSettingsState[],
    workoutId: number
  ) => {
    for (const setting of settings) {
      await drizzleDb
        .update(schema.workoutValues)
        .set({ value: setting.value })
        .where(
          and(
            eq(schema.workoutValues.workoutId, workoutId),
            eq(schema.workoutValues.settingsId, setting.id)
          )
        );

    }
  };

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

    await updateDefaultWorkoutValues(settings, currentWorkoutId);
    setCurrentInterval(preparation, 0);
    setWorkRestIntervals([
      ...intervals.filter(
        (item, index) => item.id !== 7 && index !== intervals.length - 1
      ),
      workoutSettings[6],
    ]);
    setGlobalTimer();
  };

  return (
    <Link href={"/timer"} asChild>
      <Pressable
        onPress={mainButtonCallback}
        style={mainActionButtonStyles.container}
      >
        <View style={mainActionButtonStyles.textContainer}>
          <View style={mainActionButtonStyles.titleSection}>
            <Text style={mainActionButtonStyles.titleText}>{title}</Text>
            <MaterialIcons name={icon} size={24} color="#1D2126" />
          </View>
          <Text style={mainActionButtonStyles.subtitleText}>{`${totalTime} • ${
            cycles && sets ? cycles?.value * sets?.value : ""
          } ${t("home.intervals")}  ${
            sets?.value !== 1 ? `• ${sets?.value} sets` : ""
          }`}</Text>
        </View>
      </Pressable>
    </Link>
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
