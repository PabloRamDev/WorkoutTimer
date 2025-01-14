import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function TimerActionButton() {
  const { currentInterval, workRestIntervals } = useWorkoutTimerStore();
  return (
    <View style={timerActionButtonStyles.container}>
      <View style={timerActionButtonStyles.textContainer}>
        <View style={timerActionButtonStyles.titleSection}>
          <Text
            style={timerActionButtonStyles.titleText}
          >{`${currentInterval ? currentInterval?.index + 1 : 0} / ${workRestIntervals.length - 1}`}</Text>
        </View>
      </View>
    </View>
  );
}

const timerActionButtonStyles = StyleSheet.create({
  container: {
    display: "flex",
    height: 82,
    borderRadius: 9999,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2B3035",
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
    fontSize: 32,
    color: "#fff",
  },
  subtitleText: {
    fontFamily: "Russo One",
    fontSize: 12,
    color: "#fff",
  },
});
