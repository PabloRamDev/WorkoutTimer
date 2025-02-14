import { Text, View, SafeAreaView } from "react-native";
import { StyleSheet } from "react-native";
import SettingsCardList from "@/components/index/settings-card-list";
import MainActionButton from "@/components/index/main-action-button";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";
import { eq } from "drizzle-orm";
import { workoutSettings } from "@/lib/workout-settings";
import { useWorkoutSettingsStore } from "@/state/workout-settings-store";
import { workoutSettingsState } from "@/types/settings-card";
import { useEffect } from "react";
import RestoreWorkoutButton from "@/components/index/restore-workout-button";
import IconPressable from "@/components/index/icon-pressable";
import { Link, useRouter } from "expo-router";

export default function Index() {
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });
  const { setSettings, isUpdated, setIsUpdated } = useWorkoutSettingsStore();
  const router = useRouter()

  useEffect(() => {
    const getData = async () => {
      const result = await drizzleDb
        .select()
        .from(schema.workoutValues)
        .where(eq(schema.workoutValues.workoutId, 1))
        .leftJoin(
          schema.settings,
          eq(schema.settings.id, schema.workoutValues.settingsId)
        );
      return result;
    };

    const getWorkoutValues = async () => {
      const data = await getData();

      const newWorkoutSettings = workoutSettings.map((item) => {
        if (data) {
          const newValue = data.find(
            (values) => values.workoutValues.settingsId === item.id
          );
          const isNotDefault = data.some(
            (values) =>
              values.workoutValues.settingsId === item.id &&
              values.workoutValues.value !== item.value
          );

          if (isNotDefault) {
            setIsUpdated(isNotDefault);
          }
          return {
            ...item,
            value: newValue?.workoutValues.value,
          };
        }
      });
      setSettings(
        newWorkoutSettings.filter(
          (setting) => setting?.id !== 7
        ) as workoutSettingsState[]
      );
    };

    getWorkoutValues();
  }, []);

  return (
    <SafeAreaView style={indexStyles.safeArea}>
      <View style={indexStyles.mainContainer}>
        <View style={{ flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", width: "100%", marginTop: 48 }}>
          <View style={indexStyles.titleContainer}>
            <Text style={indexStyles.title}>The Workout Timer</Text>
            <Text style={indexStyles.subtitle}> Set up your workout</Text>
            
           
          </View>
          <View style={{ flexDirection: "row", gap: 8, width: "auto" }}>
     
              <IconPressable icon="add-circle-outline" onPress={() => router.push("/(add-workout)/add-workout")} size={28} />
 
              <IconPressable icon="library-books" onPress={() => console.log("add")} size={28} />
              {/* <IconPressable icon="history" onPress={() => console.log("add")} size={24} /> */}
            </View>
        </View>
        <View style={indexStyles.settingsContainer}>
          <SettingsCardList />
        </View>
        <View style={indexStyles.mainButtonContainer}>
          {isUpdated && <RestoreWorkoutButton />}
          <MainActionButton title="start" icon="bolt" />
        </View>
      </View>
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
