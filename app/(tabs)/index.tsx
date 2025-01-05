import { Text, View } from "react-native";
import { StyleSheet } from "react-native";

export default function Index() {
  return (
    <View
      style={indexStyles.mainContainer}
    >
      <View style={indexStyles.titleContainer}>
      <Text style={indexStyles.title}>The Workout Timer</Text>
      <Text style={indexStyles.subtitle}> Set up your workout</Text>
      </View>

    </View>
  );
}

const indexStyles = StyleSheet.create({
  title: {
    fontFamily: "Russo One",
    color: "#fff",
    fontSize: 32,
  },
  subtitle: {
    fontFamily: "Russo One",
    color: "#E6FD54",
    fontSize: 16
  },
  mainContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "#1D2126",
  },
  titleContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",

  }
})