import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { useFonts } from "@expo-google-fonts/russo-one";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";


SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded, error] = useFonts({
    "Russo One": require("@/assets/fonts/RussoOne-Regular.ttf")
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
