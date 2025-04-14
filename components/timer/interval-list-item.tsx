import { useWorkoutTimerStore } from "@/state/workout-timer-store";
import React from "react";
import { View, StyleSheet, Text } from "react-native";

type intervalListItemProps = {
  index: number;
  title: string;
  isActive: boolean
};

export default function IntervalListItem({
  index,
  title,
  isActive
}: intervalListItemProps) {


  return (
    <View style={[isActive && {backgroundColor: "rgba(255,255,255,0.3)"}, intervalItemStyles.container]}>
      {title !== "Finish" && <Text style={intervalItemStyles.index}>{(index + 1).toString()}</Text>}

      <Text style={intervalItemStyles.text}>{title}</Text>
    </View>
  );
}

const intervalItemStyles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "90%",
    height: 40,
    padding: 4,
    gap: 4
  },
  index: {
    fontFamily: "Russo One",
    fontSize: 20,
    color: "#2B3035",
  },
  text: {
    flex:1,
    width: "100%",
    fontFamily: "Russo One",
    fontSize: 20,
    color: "#2B3035",
  },
});
