import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

export default function TimerActionButton() {
  const { currentInterval, workRestIntervals } = useWorkoutTimerStore();
  return (
    <View style={timerActionButtonStyles.container}>
      <View style={timerActionButtonStyles.textContainer}>
        <Pressable>
          <MaterialIcons name="skip-previous" size={36} color="#fff"/>
        </Pressable>
        <View style={timerActionButtonStyles.titleSection}>
          <Text
            style={timerActionButtonStyles.titleText}
          >{`${currentInterval && currentInterval?.item?.id !== 7 ? currentInterval?.index + 1 : currentInterval?.index} / ${workRestIntervals.length - 1}`}</Text>
        </View>
        <Pressable>
          <MaterialIcons name="skip-next" size={36} color="#fff"/>
        </Pressable>
      </View>
    </View>
  );
}

const timerActionButtonStyles = StyleSheet.create({
  container: {
    display: "flex",
    height: 82,
    width: "100%",
    borderRadius: 9999,
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#2B3035",
  },
  textContainer: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  titleSection: {
    flex: 1,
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
