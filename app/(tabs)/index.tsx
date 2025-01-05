import SettingsCard from "@/components/settings-card";
import { Text, View, ScrollView } from "react-native";
import { StyleSheet } from "react-native";
import { type ImageSource } from "expo-image";
import SettingsCardList from "@/components/settings-card-list";



export default function Index() {
  return (
    <View style={indexStyles.mainContainer}>
      <View style={indexStyles.titleContainer}>
        <Text style={indexStyles.title}>The Workout Timer</Text>
        <Text style={indexStyles.subtitle}> Set up your workout</Text>
      </View>
      <View style={indexStyles.settingsContainer}>
        <SettingsCardList />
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
    fontSize: 16,
  },
  mainContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "#1D2126",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 16,
  },
  titleContainer: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  settingsContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
});
