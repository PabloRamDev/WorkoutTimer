import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import React from "react";
import { View, StyleSheet, Text } from "react-native";

type intervalListItemProps = {
  index: number;
  title: string;
};

export default function IntervalListItem({
  index,
  title,
}: intervalListItemProps) {

  const {currentInterval} = useWorkoutTimerStore();
  return (
    <View style={[currentInterval?.index === index ? {backgroundColor: "rgba(255,255,255,0.2)"} : {} , intervalItemStyles.container]}>
      <Text style={intervalItemStyles.index}>{(index + 1).toString()}</Text>
      <Text style={intervalItemStyles.text}>{title}</Text>
    </View>
  );
}

const intervalItemStyles = StyleSheet.create({
  container: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "80%",
    padding: 4,
    gap: 8
  },
  index: {
    fontFamily: "Russo One",
    fontSize: 24,
    color: "#2B3035",
  },
  text: {
    flex:1,
    width: "100%",
    fontFamily: "Russo One",
    fontSize: 24,
    color: "#2B3035",
  },
});
