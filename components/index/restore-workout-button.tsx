import { MaterialIcons } from '@expo/vector-icons'
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { useSQLiteContext } from 'expo-sqlite';
import React from 'react'
import { Pressable, StyleSheet, Text } from 'react-native';
import * as schema from "@/db/schema";
import { workoutSettingsState } from '@/types/settings-card';
import { and, eq } from 'drizzle-orm';
import { workoutSettings } from '@/lib/workout-settings';
import { useWorkoutSettingsStore } from '@/state/workout-settings-store';
import { validatePathConfig } from 'expo-router/build/fork/getPathFromState-forks';
import { restoreWorkoutValues } from '@/db/mutations';

export default function RestoreWorkoutButton() {

    const db = useSQLiteContext();
    const drizzleDb = drizzle(db, { schema });
    const {setSettings, setIsUpdated, setCurrentWokroutId, setWorkoutName} = useWorkoutSettingsStore()
  
    const updateDefaultWorkoutValues = async (
      settings: workoutSettingsState[],
      workoutId: number
    ) => {
      for (const setting of settings) {
        await restoreWorkoutValues(setting.value, workoutId, setting.id)
        // await drizzleDb
        //   .update(schema.workoutValues)
        //   .set({ value: setting.value})
        //   .where(
        //     and(
        //       eq(schema.workoutValues.workoutId, workoutId),
        //       eq(schema.workoutValues.settingsId, setting.id)
        //     )
        //   );
      }

      setSettings(workoutSettings.filter(value => value.id !== 7));
      setWorkoutName("Set up your workout")
      setCurrentWokroutId(1)
      setIsUpdated(false);
    };
  return (
    <Pressable style={saveWorkoutButtonStyles.container} onPress={() => updateDefaultWorkoutValues(workoutSettings, 1) }>
        <MaterialIcons name='autorenew' color={"#E6FD54"} size={32} />
        <Text style={saveWorkoutButtonStyles.text}>
          Restore Defaults
        </Text>
    </Pressable>
  )
}

const saveWorkoutButtonStyles = StyleSheet.create({
    container: {
        flex: 1/4,
        height: 82,
        width: 82,
        borderRadius: 16,
        padding: 4,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#E6FD54",
        color: "#E6FD54"
        // backgroundColor: "#E6FD54",
      },
      text: {
        fontFamily: "Russo One",
        fontSize: 12,
        color: "#E6FD54"
      }
})
