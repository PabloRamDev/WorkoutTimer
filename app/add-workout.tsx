import { Text, View, SafeAreaView, TextInput } from "react-native";
import { StyleSheet } from "react-native";
import SettingsCardList from "@/components/index/settings-card-list";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import BackButton from "@/components/timer/back-button";
import AddWorkoutButton from "@/components/add-workout/add-workout-button";
import WorkoutSaveModal from "@/components/add-workout/workout-save-modal";
import { useState } from "react";
import { useWorkoutSettings } from "@/hooks/use-workout-settings";
import { createWorkout } from "@/db/mutations";
import { useRouter } from "expo-router";
import { workoutSettingsState } from "@/types/settings-card";
import { useTranslation } from "react-i18next";

export default function AddWorkout() {
  const { getWorkoutValues } = useWorkoutSettings();
  const { settings } = useWorkoutSettingsStore();
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [text, onChangeText] = useState<string>("");

  const {t} = useTranslation();

  const router = useRouter();

  const handleClose = () => {
    setIsVisible(false);
  };

  const alertCallback = () => {
    getWorkoutValues();
    router.back();
  };

  const saveWorkout = async (
    settings: workoutSettingsState[],
    name: string
  ) => {
    try {
      await createWorkout(settings, text).then(() => router.push("/workouts"));
    } catch (e) {
      console.log(e);
    }
  };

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
          <BackButton
            color="#E6FD54"
            {...(text !== ""
              ? {
                  alert: {
                    title: t("features.addWorkout.exit"),
                    message: t("features.addWorkout.sure"),
                    ok: { text: t("features.addWorkout.ok"), callback: alertCallback },
                    cancel: { text: t("features.addWorkout.cancel") },
                  },
                }
              : { alert: undefined })}
          />
          <View style={indexStyles.titleContainer}>
            <Text style={indexStyles.title}>{t("features.addWorkout.title")}</Text>
            {/* <Text style={indexStyles.subtitle}> Set up your workout</Text> */}
          </View>
        </View>
        <View style={indexStyles.inputContainer}>
          <Text style={indexStyles.label}>{t("features.addWorkout.subtitle")}</Text>
          <TextInput
            style={indexStyles.textInput}
            onChangeText={onChangeText}
            value={text}
            placeholder={t("features.addWorkout.placeholder")}
            placeholderTextColor="#8a9832"
          ></TextInput>
        </View>
        <View style={indexStyles.settingsContainer}>
          <Text style={indexStyles.label}>{t("features.addWorkout.subtitle2")}</Text>
          <SettingsCardList />
        </View>
        <View style={indexStyles.mainButtonContainer}>
          <AddWorkoutButton
            title="save"
            callback={() => saveWorkout(settings, text)}
          />
        </View>
      </View>
      <WorkoutSaveModal
        isVisible={isVisible}
        onClose={handleClose}
        title="Confirm"
      />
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
    color: "#fff",
  },
  inputContainer: {
    width: "100%",
    paddingVertical: 8,
    gap: 4,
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
