import React, { useEffect, useRef } from "react";
import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { View, ScrollView, Text, StyleSheet } from "react-native";
import IntervalListItem from "./interval-list-item";
import { FlatList } from "react-native";
import { workoutSettingsState } from "@/types/settings-card";
import { useTranslation } from "react-i18next";

export default function IntervalListComponent() {
  const { currentInterval, workRestIntervals } = useWorkoutTimerStore();
  const intervalListRef = useRef<FlatList<workoutSettingsState>>(null);
  const {t} = useTranslation(); 

  useEffect(() => {
    if (currentInterval && currentInterval?.index < workRestIntervals.length + 1) {
      intervalListRef.current?.scrollToIndex({
        index: currentInterval.index ?? 1,
      });
    }
    return () => {};
  }, [currentInterval]);

  return (
    <FlatList
      ref={intervalListRef}
      contentContainerStyle={intervalListStyles.container}
      keyExtractor={(item, index) => index.toString()}
      data={workRestIntervals}
      getItemLayout={(data, index) => (
        {length: 40, offset: 40 * index, index}
      )}
      renderItem={(item) => (
        <IntervalListItem
          index={item.index}
          title={t(`workoutSettings.${item.item.title.toLowerCase()}`)}
          isActive={item.index === currentInterval?.index}
        />
      )}
    />
  );
}

const intervalListStyles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
