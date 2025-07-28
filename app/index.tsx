import { Text, View, SafeAreaView, BackHandler, Alert } from "react-native";
import { StyleSheet } from "react-native";
import SettingsCardList from "@/components/index/settings-card-list";
import MainActionButton from "@/components/index/main-action-button";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { useEffect } from "react";
import RestoreWorkoutButton from "@/components/index/restore-workout-button";
import IconPressable from "@/components/index/icon-pressable";
import { useRouter } from "expo-router";
import { useWorkoutSettings } from "@/hooks/use-workout-settings";
import { useSQLiteContext } from "expo-sqlite";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { StatusBar } from "expo-status-bar";
import { useRouteInfo } from "expo-router/build/hooks";
import { useTranslation } from "react-i18next";

export default function Index() {
  const router = useRouter();
  const routeInfo = useRouteInfo();
  const { isUpdated, workoutName } =
    useWorkoutSettingsStore();
  const { getWorkoutValues } = useWorkoutSettings();
  const db = useSQLiteContext();
  useDrizzleStudio(db);

  const { t } = useTranslation();

  useEffect(() => {
    getWorkoutValues();

    const onBackPress = () => {
      if (routeInfo.pathname === "/") {
        Alert.alert(
          t("home.exit"),
          t("home.exit subtitle"),
          [
            {
              text: t("home.cancel"),
              onPress: () => {},
              style: "cancel",
            },
            { text: t("home.yes"), onPress: () => BackHandler.exitApp() },
          ],
          { cancelable: false }
        );
        return true;
      }
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      onBackPress
    );

    return () => backHandler.remove();
  }, [routeInfo]);

  console.log(workoutName)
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
          }}
        >
          <View style={indexStyles.titleContainer}>
            <Text style={indexStyles.title}>{t("home.title")}</Text>
            <Text style={indexStyles.subtitle}>{t(workoutName == "Default Workout" ? `home.${workoutName.toLowerCase()}` : workoutName)}</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 8, width: "auto" }}>
            <IconPressable
              icon="add-circle-outline"
              onPress={() => router.push("/add-workout")}
              size={28}
            />

            <IconPressable
              icon="library-books"
              onPress={() => router.push("/workouts")}
              size={28}
            />
          </View>
        </View>
        <View style={indexStyles.settingsContainer}>
          <SettingsCardList />
        </View>
        <View style={indexStyles.mainButtonContainer}>
          {isUpdated && <RestoreWorkoutButton />}
          <MainActionButton title={t("home.start")} icon="bolt" />
        </View>
      </View>
      <StatusBar style="light" />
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
  safeArea: {
    flex: 1,
    backgroundColor: "#1D2126",
    paddingVertical: 16,
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    gap: 16,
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
