
import { Text, View, SafeAreaView } from "react-native";
import { StyleSheet } from "react-native";
import { router } from "expo-router";
import SettingsCardList from "@/components/settings-card-list";
import MainActionButton from "@/components/main-action-button";
import { useSQLiteContext } from "expo-sqlite";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";
import { eq } from "drizzle-orm";




export default function Index() {

      const db = useSQLiteContext();
      const drizzleDb = drizzle(db, { schema});
      
      const { data } = useLiveQuery(drizzleDb.select().from(schema.workoutValues).leftJoin(schema.settings, eq(schema.settings.id, schema.workoutValues.settingsId)));


      console.log(data)
    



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
    <MainActionButton title="start" icon="bolt"/>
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
    marginTop: 48,
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
  },
  settingsContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    height: "70%",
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
