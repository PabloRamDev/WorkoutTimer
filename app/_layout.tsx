import React, { Suspense } from "react";
import { ActivityIndicator } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SQLiteProvider} from "expo-sqlite";
import useLoadAssets from "@/hooks/use-load-assets";
import { DATABASE_NAME } from "@/db/client";
import { useRoute } from "@react-navigation/native";

export default function RootLayout() {
  const { isLoaded } = useLoadAssets();
  if (!isLoaded) return null;
  return <RootLayoutNavigation />;
}

function RootLayoutNavigation() {
  return (
    <Suspense fallback={<ActivityIndicator size="large" />}>
      <SQLiteProvider
        databaseName={DATABASE_NAME}
        options={{ enableChangeListener: true }}
        useSuspense
      >
        <Stack>
          <Stack.Screen
            name="index"
            options={{ headerShown: false, animation: "default"}}
          />
          <Stack.Screen name="timer" options={{ headerShown: false }} />
          <Stack.Screen name="add-workout" options={{ headerShown: false, animation: "slide_from_right" }} />
          <Stack.Screen name="edit-workout" options={{ headerShown: false, animation: "slide_from_right" }} />
          <Stack.Screen name="workouts" options={{ headerShown: false, animation: "slide_from_right" }}/>
        </Stack>
        

      </SQLiteProvider>
    </Suspense>
  );
}
