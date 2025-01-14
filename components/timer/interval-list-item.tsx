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
  return (
    <View style={intervalItemStyles.container}>
      <Text style={intervalItemStyles.text}>{index}</Text>
      <Text style={intervalItemStyles.text}>{title}</Text>
    </View>
  );
}

const intervalItemStyles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text: {
    fontFamily: "Russo One",
    fontSize: 24,
    color: "#2B3035",
  },
});
