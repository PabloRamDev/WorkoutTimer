import SettingsCard from "@/components/settings-card";
import { Text, View, ScrollView, SafeAreaView } from "react-native";
import { StyleSheet } from "react-native";
import { type ImageSource } from "expo-image";
import SettingsCardList from "@/components/settings-card-list";
import MainActionButton from "@/components/main-action-button";



export default function Index() {
  return (
    <SafeAreaView style={indexStyles.safeArea}>
      <View style={indexStyles.mainContainer}>
      <View style={indexStyles.titleContainer}>
        <Text style={indexStyles.title}>The Workout Timer</Text>
        <Text style={indexStyles.subtitle}> Set up your workout</Text>
      </View>
      <View style={indexStyles.settingsContainer}>
        <SettingsCardList />
      </View>
      <View style={indexStyles.mainButtonContainer}>
    <MainActionButton title="start" icon="bolt" callback={() => alert("Main button pressed")}/>
      </View>
      </View>
    </SafeAreaView>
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
  safeArea: {
    flex: 1,
    backgroundColor: "#1D2126",
  },
  mainContainer: {
    flex: 1,
    padding: 16,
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
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
  mainButtonContainer: {
    display: "flex",
    alignSelf: "flex-end",
    marginStart: "100%",
    width: "100%",
    height: "auto",
    
  }
});
