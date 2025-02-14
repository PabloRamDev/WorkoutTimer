import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import * as schema from "@/db/schema"

export const DATABASE_NAME = 'workout_db';

const expoDb = openDatabaseSync(DATABASE_NAME, {enableChangeListener: true});
export const db = drizzle(expoDb, {schema});