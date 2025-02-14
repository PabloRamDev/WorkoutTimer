import { Text, View, SafeAreaView, TextInput } from "react-native";
import { StyleSheet } from "react-native";
import SettingsCardList from "@/components/index/settings-card-list";
import MainActionButton from "@/components/index/main-action-button";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import BackButton from "@/components/timer/back-button";
import AddWorkoutButton from "@/components/add-workout/add-workout-button";
import WorkoutSaveModal from "@/components/add-workout/workout-save-modal";
import { useState } from "react";
import { workoutSettings } from "@/lib/workout-settings";

export default function AddWorkout() {
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });
  const { setSettings, isUpdated, setIsUpdated } = useWorkoutSettingsStore();
  const [isVisible, setIsVisible] = useState<boolean>(false)

  const handleClose = () => {
    setIsVisible(false);
  }

  const alertCallback = () => {
        setSettings(workoutSettings.filter(value => value.id !== 7));
        setIsUpdated(false);
  }

  return (
    <SafeAreaView style={indexStyles.safeArea}>
      <View style={indexStyles.mainContainer}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            width: "100%",
            marginTop: 48,
            gap: 10,
          }}
        >
          <BackButton color="#E6FD54" alert={{title: "Exit without saving", message: "Are you sure leaving without saving?", ok: {text: "Ok", callback: alertCallback}, cancel: {text: "Cancel"}}}/>
          <View style={indexStyles.titleContainer}>
            <Text style={indexStyles.title}>New Workout</Text>
            {/* <Text style={indexStyles.subtitle}> Set up your workout</Text> */}
          </View>
        </View>
        <View style={indexStyles.inputContainer}>
                <Text style={indexStyles.label}>
                    Workout Name
                </Text>
          <TextInput
            style={indexStyles.textInput}
            placeholder="My Awesome Workout"
            placeholderTextColor="#8a9832"
          ></TextInput>
          </View>
        <View style={indexStyles.settingsContainer}>
        <Text style={indexStyles.label}>
                    Workout Settings
                </Text>
          <SettingsCardList />
        </View>
        <View style={indexStyles.mainButtonContainer}>
          <AddWorkoutButton title="save" callback={() => setIsVisible(true)}/>
        </View>
      </View>
      <WorkoutSaveModal isVisible={isVisible} onClose={handleClose} title="Confirm" />
    </SafeAreaView>
  );
}

const indexStyles = StyleSheet.create({
  title: {
    fontFamily: "Russo One",
    color: "#fff",
    fontSize: 24,
    textTransform: "uppercase",
  },
  subtitle: {
    fontFamily: "Russo One",
    color: "#E6FD54",
    fontSize: 16,
  },
  label: {
    fontFamily: "Russo One",
    fontSize: 16,
    color: "#fff"
  },
  inputContainer: {
    width: "100%",
    paddingVertical: 8,
    gap: 4
  },
  textInput: {
    borderBottomColor: "#8a9832",
    borderBottomWidth: 2,
    fontFamily: "Russo One",
    fontSize: 24,
    color: "#E6FD54",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#1D2126",
    paddingVertical: 16,
    height: "100%",
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 16,
    height: "100%",
  },
  titleContainer: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
    flex: 1,
  },
  settingsContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 8,
  },
  mainButtonContainer: {
    flexDirection: "row",
    display: "flex",
    alignSelf: "flex-end",
    marginStart: "100%",
    width: "100%",
    height: "auto",
    gap: 8,
  },
});
