import React, { useEffect, Suspense } from "react";
import { ActivityIndicator } from 'react-native';
import { Stack } from "expo-router";
import { useFonts } from "@expo-google-fonts/russo-one";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { SQLiteProvider, openDatabaseSync } from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import migrations from '@/drizzle/migrations';
import { useDrizzleStudio } from 'expo-drizzle-studio-plugin';
import * as schema from "@/db/schema";

SplashScreen.preventAutoHideAsync();

export const DATABASE_NAME = 'workout_db';

export default function RootLayout() {

  
  const [loaded, err] = useFonts({
    "Russo One": require("@/assets/fonts/RussoOne-Regular.ttf")
  })
  const expoDb = openDatabaseSync(DATABASE_NAME);
  const db = drizzle(expoDb, {schema});
  const { success, error} = useMigrations(db, migrations);

  useDrizzleStudio(expoDb);



  useEffect(() => {
    if( loaded || err ) {
      SplashScreen.hideAsync();
    }
    const result = async () => {
      // const res = await db.query.workoutValues.findMany({
      //   with: {
      //     settings: true
      //   }
      // });

      const res = await db.select().from(schema.workouts)
      console.log(res)
      return res
    }


    if(success){
      result()
    }else{
      console.log(error)
    }
    },[loaded, err])


      return (
        <Suspense fallback={<ActivityIndicator size="large" />}>
          <SQLiteProvider
          databaseName={DATABASE_NAME}
          options={{enableChangeListener: true}}
          useSuspense>
      <Stack>
        <Stack.Screen name="(tabs)" options={{headerShown: false}} />
        <Stack.Screen name="(timer)" options={{headerShown: false}} />
        </Stack>
      <StatusBar style="light" />
      </SQLiteProvider>
      </Suspense>
    )


}
