import { db } from "./client";
import * as schema from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getWorkoutById(id: number) {
          const result = await db
            .select()
            .from(schema.workoutValues)
            .where(eq(schema.workoutValues.workoutId, id))
            .leftJoin(
              schema.settings,
              eq(schema.settings.id, schema.workoutValues.settingsId)
            );
          return result;
}

export async function getAllWorkouts(){
    const result = await db.select().from(schema.workouts);
    return result;
}

