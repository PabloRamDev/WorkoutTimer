import { db } from "@/db/client";
import migrations from "@/drizzle/migrations";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { useFonts } from "@expo-google-fonts/russo-one";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function useLoadAssets() {
  const [hasLoadedFonts, loadingFontsError] = useFonts({
    "Russo One": require("@/assets/fonts/RussoOne-Regular.ttf"),
  });

  const { success: hasRunMigrations, error: runningMigrationError } =
    useMigrations(db, migrations);

  useEffect(() => {
    if (loadingFontsError) throw loadingFontsError;
    if (runningMigrationError) throw runningMigrationError;
  }, [loadingFontsError, runningMigrationError]);

  useEffect(() => {
    if (hasLoadedFonts && hasRunMigrations) {
      SplashScreen.hideAsync();
    }
  }, [hasLoadedFonts, hasRunMigrations]);

  return { isLoaded: hasLoadedFonts && hasRunMigrations };
}
