import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { RussoOne_400Regular, useFonts } from "@expo-google-fonts/russo-one";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";


SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded, error] = useFonts({
    RussoOne_400Regular
  })

  useEffect(() => {
    if( loaded || error) {
      SplashScreen.hideAsync();
    }

  },[loaded, error])

  return (
    <>
  <Stack>
    <Stack.Screen name="(tabs)" options={{headerShown: false}} />
    <Stack.Screen name="(timer)" options={{headerShown: false}} />
    </Stack>
  <StatusBar style="light" />
  </>
)
}
